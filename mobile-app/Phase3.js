import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Linking, Alert } from 'react-native';
import Svg, { Path } from 'react-native-svg';

function ActionIcon({ name, size = 18, color = '#0F4C8A' }) {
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
    <View style={{ marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#DCE5F0' }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {canChat && <TouchableOpacity onPress={() => setChatOpen(!chatOpen)} style={{ backgroundColor: '#1A66B8', padding: 10, borderRadius: 8 }}>
          <ActionIcon name="chat" color="#FFFFFF" /><Text style={{ color: '#fff', fontWeight: '600', marginLeft: 6 }}>{chatOpen ? 'Close chat' : 'Chat'}</Text>
        </TouchableOpacity>}
        {!!otherPhone && <TouchableOpacity onPress={() => Linking.openURL('tel:' + otherPhone).catch(() => Alert.alert('Call', otherPhone))} style={{ backgroundColor: '#0F4C8A', padding: 10, borderRadius: 8 }}>
          <View style={{flexDirection:'row',alignItems:'center',gap:6}}><ActionIcon name="phone" color="#FFFFFF"/><Text style={{ color: '#fff', fontWeight: '600' }}>Call {isAssoc ? 'patient' : 'associate'}</Text></View>
        </TouchableOpacity>}
      </View>

      {chatOpen && <View style={{ backgroundColor: '#F3F7FC', borderRadius: 10, padding: 10, marginTop: 8 }}>
        <Text style={{ fontWeight: '700', marginBottom: 6 }}>Chat</Text>
        {messages.map((m, index) => (
          <View key={m._id || index} style={{ alignSelf: String(m.sender?._id || m.sender) === String(myId) ? 'flex-end' : 'flex-start', maxWidth: '88%', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5F0', borderRadius: 12, padding: 8, marginVertical: 3 }}>
            <Text style={{ fontSize: 12, color: '#5B6B80' }}>{m.sender?.name || 'User'} • {timeLabel(m.createdAt)}</Text>
            <Text>{m.text}</Text>
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <TextInput value={draft} onChangeText={setDraft} placeholder="Message" maxLength={2000} style={{ flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5F0', borderRadius: 8, padding: 10 }} />
          <TouchableOpacity disabled={sending || !draft.trim()} onPress={send} style={{ backgroundColor: '#1A66B8', padding: 12, borderRadius: 8, opacity: sending || !draft.trim() ? 0.5 : 1 }}>
            <ActionIcon name="send" color="#FFFFFF" /><Text style={{ color: '#fff', fontWeight: '700', marginLeft: 6 }}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>}

      {isAssoc && ['accepted', 'on_the_way'].includes(booking.status) && <View style={{ backgroundColor: 'rgba(240,245,255,0.40)', borderRadius: 8, padding: 10, marginTop: 8 }}>
        <Text style={{ fontWeight: '700' }}>Share arrival time</Text>
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', marginTop: 6 }}>
          <TextInput value={etaMinutes} onChangeText={setEtaMinutes} keyboardType="number-pad" placeholder="Minutes" style={{ flex: 1, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5F0', borderRadius: 8, padding: 9 }} />
          <TouchableOpacity onPress={updateEta} style={{ backgroundColor: '#1A66B8', padding: 10, borderRadius: 8 }}><Text style={{ color: '#fff', fontWeight: '700' }}>Update ETA</Text></TouchableOpacity>
        </View>
      </View>}
      {!isAssoc && booking.etaMinutes > 0 && ['accepted', 'ongoing'].includes(booking.status) && <Text style={{ color: '#1A66B8', fontWeight: '700', marginTop: 8 }}>ETA: {booking.etaMinutes} minutes • updated {timeLabel(booking.etaUpdatedAt)}</Text>}
    </View>
  );
}
