const { User, Notification } = require('./models');

async function sendPushToUser(userId, title, body, data = {}) {
  try {
    const user = await User.findById(userId).select('expoPushTokens');
    const tokens = (user?.expoPushTokens || []).filter((token) => /^Expo(nent)?PushToken\[.+\]$/.test(token));
    if (!tokens.length) return;
    const messages = tokens.map((to) => ({
      to, sound: 'default', title, body, data,
      channelId: 'booking-updates',
      priority: 'high',
    }));
    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Accept-encoding': 'gzip, deflate', 'Content-Type': 'application/json' },
      body: JSON.stringify(messages),
    });
    if (!response.ok) throw new Error('Expo push gateway returned ' + response.status);
    const result = await response.json();
    const invalid = [];
    (result.data || []).forEach((item, index) => {
      if (item.status === 'error' && item.details?.error === 'DeviceNotRegistered') invalid.push(tokens[index]);
    });
    if (invalid.length) await User.updateOne({ _id: userId }, { $pull: { expoPushTokens: { $in: invalid } } });
  } catch (error) {
    console.warn('Push notification failed:', error.message);
  }
}

async function notifyBooking(booking, recipientId, title, body) {
  if (!recipientId) return;
  const bookingId = String(booking._id);
  const data = { type: 'booking_update', bookingId };
  try {
    await Notification.create({ recipient: recipientId, title, body, data });
  } catch (error) {
    console.warn('Notification history save failed:', error.message);
  }
  await sendPushToUser(recipientId, title, body, data);
}

// In-app history plus phone push, for updates that are not tied to a booking.
async function notifyUser(recipientId, title, body, data = {}) {
  if (!recipientId) return;
  try {
    await Notification.create({ recipient: recipientId, title, body, data });
  } catch (error) {
    console.warn('Notification history save failed:', error.message);
  }
  await sendPushToUser(recipientId, title, body, data);
}

module.exports = { sendPushToUser, notifyBooking, notifyUser };
