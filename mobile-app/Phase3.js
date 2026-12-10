import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Linking, Alert } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { C, s, dyn } from './theme';

function ActionIcon({ name, size = 18, color = C.pDark }) {
  const paths = {
    chat: 'M4 5h16v12H9l-5 4z M8 10h8 M8 13h5',
    phone: 'M7 3h3l2 5-2 2a14 14 0 0 0 4 4l2-2 5 2v3c0 1-1 2-2 2C10 19 5 14 5 5c0-1 1-2 2-2z',
    pin: 'M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    phone: 'M7 3h3l2 5-2 2a14 14 0 0 0 4 4l2-2 5 2v3c0 1-1 2-2 2C10 19 5 14 5 5c0-1 1-2 2-2z',
    pin: 'M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12z M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    send: 'M22 2 11 13 M22 2 15 22l-4-9-9-4z',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  };
  return <Svg width={size} height={size} viewBox="0 0 24 24"><Path d={paths[name] || paths.pin} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></Svg>;
}

const timeLabel = (value) => value ? new Date(value).toLocaleString() : 'Not available';

export function BookingTools({ booking, isAssoc, api, apiUrl, notify }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [etaMinutes, setEtaMinutes] = useState(String(booking.etaMinutes || 20));
  const otherPhone = isAssoc ? booking.patient?.phone : booking.helper?.phone;
  const canChat = ['accepted', 'on_the_way', 'ongoing'].includes(booking.status);

  const loadChat = async () => {
    try { setMessages(await api('/bookings/' + booking._id + '/chat')); } catch (_) {}
  };
  useEffect(() => {
    if (!chatOpen) return undefined;
    loadChat();
    const timer = setInterval(loadChat, 5000);
    return () => clearInterval(timer);
  }, [chatOpen, booking._id]);

  const myId = isAssoc ? booking.helper?._id : booking.patient?._id;
  const updateEta = async () => {
    const minutes = Number(etaMinutes);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) return notify('ETA must be between 1 and 600 minutes', true);
    try { await api('/bookings/' + booking._id + '/eta', 'POST', { minutes }); notify('ETA shared with the patient'); }
    catch (e) { notify(e.message, true); }
  };

  const send = async () => {
    const text = draft.trim();
    if (!text || sending) return;
    try {
      setSending(true);
      await api('/bookings/' + booking._id + '/chat', 'POST', { text });
      setDraft('');
      await loadChat();
    } catch (e) { notify(e.message, true); } finally { setSending(false); }
  };

  return (
    <View style={s.bookingToolsView}>
      <View style={s.newBookingRow}>
        {canChat && <TouchableOpacity onPress={() => setChatOpen(!chatOpen)} style={s.bookingToolsTouchBox}>
          <ActionIcon name="chat" color={C.card} /><Text style={s.bookingToolsText}>{chatOpen ? 'Close chat' : 'Chat'}</Text>
        </TouchableOpacity>}
        {!!otherPhone && <TouchableOpacity onPress={() => Linking.openURL('tel:' + otherPhone).catch(() => Alert.alert('Call', otherPhone))} style={s.bookingToolsTouchBox2}>
          <View style={s.bookingToolsRow}><ActionIcon name="phone" color={C.card}/><Text style={s.bookingToolsText2}>Call {isAssoc ? 'patient' : 'associate'}</Text></View>
        </TouchableOpacity>}
      </View>

      {chatOpen && <View style={s.bookingToolsBox}>
        <Text style={s.bookingToolsText3}>Chat</Text>
        {messages.map((m, index) => (
          <View key={m._id || index} style={[s.bookingToolsBox2, String(m.sender?._id || m.sender) === String(myId) ? s.bookingToolsOnView : s.bookingToolsOffView]}>
            <Text style={s.bookingToolsText4}>{m.sender?.name || 'User'} • {timeLabel(m.createdAt)}</Text>
            <Text>{m.text}</Text>
          </View>
        ))}
        <View style={s.bookingToolsRow2}>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Message" maxLength={2000} style={s.bookingToolsFieldBox} />
          <TouchableOpacity disabled={sending || !draft.trim()} onPress={send} style={[s.bookingToolsTouchBox3, sending || !draft.trim() ? s.bookingToolsTouchOnView : s.bookingToolsTouchOffView]}>
            <ActionIcon name="send" color={C.card} /><Text style={s.bookingToolsText5}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>}

      {isAssoc && ['accepted', 'on_the_way'].includes(booking.status) && <View style={s.bookingToolsBox3}>
        <Text style={s.supportCardText}>Share arrival time</Text>
        <View style={s.bookingToolsRow3}>
          <TextInput value={etaMinutes} onChangeText={setEtaMinutes} keyboardType="number-pad" placeholder="Minutes" style={s.bookingToolsFieldBox2} />
          <TouchableOpacity onPress={updateEta} style={s.bookingToolsTouchBox}><Text style={s.appText3}>Update ETA</Text></TouchableOpacity>
        </View>
      </View>}
      {!isAssoc && booking.etaMinutes > 0 && ['accepted', 'ongoing'].includes(booking.status) && <Text style={s.bookingToolsText6}>ETA: {booking.etaMinutes} minutes • updated {timeLabel(booking.etaUpdatedAt)}</Text>}
    </View>
  );
}
