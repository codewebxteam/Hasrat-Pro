import { useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { CheckCircle2, FileText, MessageSquare, Send, X, XCircle } from 'lucide-react-native';
import { formatINR } from '@marketplace/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

export default function BuyerChatRfqScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'messages' | 'rfq'>('messages');
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [draftMsg, setDraftMsg] = useState('');

  const chats = useDemoStore((s) => s.chats);
  const sendChatMessage = useDemoStore((s) => s.sendChatMessage);
  const rfqs = useDemoStore((s) => s.rfqs);
  const acceptQuotation = useDemoStore((s) => s.acceptQuotation);
  const rejectQuotation = useDemoStore((s) => s.rejectQuotation);

  const activeChat = chats.find((c) => c.id === activeChatId) ?? null;

  const handleSend = () => {
    if (!activeChat || !draftMsg.trim()) return;
    sendChatMessage(activeChat.id, draftMsg.trim());
    setDraftMsg('');
  };

  const handleAccept = (rfqId: string) => {
    const order = acceptQuotation(rfqId);
    if (order) {
      Alert.alert(
        'Quotation Accepted',
        `Order ${order.orderNumber} created from quotation.`,
        [{ text: 'View Order', onPress: () => router.push('/(buyer)/orders') }],
      );
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart />

      {/* Segmented Tabs */}
      <View style={styles.tabBar}>
        <Pressable
          onPress={() => setTab('messages')}
          style={[styles.tabBtn, tab === 'messages' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, tab === 'messages' && styles.tabTextActive]}>
            Messages & Support ({chats.length})
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('rfq')}
          style={[styles.tabBtn, tab === 'rfq' && styles.tabBtnActive]}
        >
          <Text style={[styles.tabText, tab === 'rfq' && styles.tabTextActive]}>
            RFQ & Quotations ({rfqs.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {tab === 'messages' ? (
          <>
            {chats.map((chat) => (
              <Pressable
                key={chat.id}
                onPress={() => setActiveChatId(chat.id)}
                style={styles.chatCard}
              >
                <View style={styles.chatAvatar}>
                  <MessageSquare size={18} color={COLORS.white} />
                  <View style={styles.onlineDot} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.chatName}>{chat.partnerName}</Text>
                    <Text style={styles.chatTime}>{chat.time}</Text>
                  </View>
                  <Text style={styles.chatRole}>{chat.roleLabel}</Text>
                  <Text style={styles.chatPreview} numberOfLines={1}>{chat.lastMessage}</Text>
                </View>
                {chat.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{chat.unread}</Text>
                  </View>
                )}
              </Pressable>
            ))}
          </>
        ) : (
          <>
            <Pressable style={styles.newRfqBtn} onPress={() => router.push('/(buyer)/categories')}>
              <Text style={styles.newRfqText}>+ Request New Quotation from Any Product</Text>
            </Pressable>

            {rfqs.map((rfq) => (
              <View key={rfq.id} style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.rfqNum}>{rfq.rfqNumber}</Text>
                  <StatusBadge
                    label={rfq.status.toUpperCase()}
                    tone={
                      rfq.status === 'accepted'
                        ? 'green'
                        : rfq.status === 'quoted'
                        ? 'blue'
                        : rfq.status === 'rejected'
                        ? 'red'
                        : 'amber'
                    }
                  />
                </View>
                <Text style={styles.title}>{rfq.productTitle}</Text>
                <Text style={styles.meta}>
                  {rfq.storeName} • {rfq.requestedQty} {rfq.unit}
                </Text>
                <Text style={styles.variant}>{rfq.variantSummary}</Text>

                {rfq.quotation ? (
                  <View style={styles.quoteBox}>
                    <View style={styles.rowBetween}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <FileText size={15} color={COLORS.primary} />
                        <Text style={styles.quoteTitle}>Quotation {rfq.quotation.quotationNumber}</Text>
                      </View>
                      <Text style={styles.quoteTotal}>{formatINR(rfq.quotation.totalAmount)}</Text>
                    </View>
                    <Text style={styles.quoteDetail}>
                      Rate: {formatINR(rfq.quotation.unitPrice)}/{rfq.unit} • Delivery: {rfq.quotation.deliveryDays} days
                    </Text>
                    <Text style={styles.quoteDetail}>
                      Packaging: {formatINR(rfq.quotation.packagingCharges)} • Transport: {formatINR(rfq.quotation.transportCharges)}
                    </Text>
                    <Text style={styles.quoteDetail}>Terms: {rfq.quotation.paymentTerms}</Text>

                    {rfq.status === 'quoted' && (
                      <View style={styles.quoteActions}>
                        <Pressable style={styles.rejectBtn} onPress={() => rejectQuotation(rfq.id)}>
                          <XCircle size={15} color={COLORS.primary} />
                          <Text style={styles.rejectText}>Reject</Text>
                        </Pressable>
                        <Pressable style={styles.acceptBtn} onPress={() => handleAccept(rfq.id)}>
                          <CheckCircle2 size={15} color={COLORS.white} />
                          <Text style={styles.acceptText}>Accept & Order</Text>
                        </Pressable>
                      </View>
                    )}
                  </View>
                ) : (
                  <Text style={styles.waiting}>Awaiting seller quotation...</Text>
                )}
              </View>
            ))}
          </>
        )}
      </ScrollView>

      {/* Interactive Chat Thread Modal */}
      <Modal visible={Boolean(activeChat)} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.chatModal}>
            <View style={styles.chatModalHeader}>
              <View>
                <Text style={styles.chatModalTitle}>{activeChat?.partnerName}</Text>
                <Text style={styles.chatModalSub}>{activeChat?.roleLabel}</Text>
              </View>
              <Pressable onPress={() => setActiveChatId(null)}>
                <X size={20} color={COLORS.textMuted} />
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.msgList}>
              {activeChat?.messages.map((m) => (
                <View
                  key={m.id}
                  style={[styles.msgBubble, m.sender === 'me' ? styles.msgMe : styles.msgThem]}
                >
                  <Text style={[styles.msgText, m.sender === 'me' && { color: COLORS.white }]}>
                    {m.text}
                  </Text>
                  <Text style={[styles.msgTime, m.sender === 'me' && { color: 'rgba(255,255,255,0.75)' }]}>
                    {m.time}
                  </Text>
                </View>
              ))}
            </ScrollView>

            <View style={styles.inputBar}>
              <TextInput
                value={draftMsg}
                onChangeText={setDraftMsg}
                placeholder="Type your message..."
                style={styles.msgInput}
                returnKeyType="send"
                onSubmitEditing={handleSend}
              />
              <Pressable style={styles.sendBtn} onPress={handleSend}>
                <Send size={16} color={COLORS.white} />
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.white },
  tabBar: { flexDirection: 'row', marginHorizontal: SPACING.md, marginTop: 6, backgroundColor: COLORS.surfaceMuted, borderRadius: RADII.md, padding: 3, gap: 4 },
  tabBtn: { flex: 1, paddingVertical: 8, borderRadius: RADII.sm, alignItems: 'center' },
  tabBtnActive: { backgroundColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },
  scroll: { padding: SPACING.md, gap: 10 },
  chatCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: 12 },
  chatAvatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 11, height: 11, borderRadius: 6, backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.white },
  chatName: { fontSize: 14, fontWeight: '800', color: COLORS.text },
  chatTime: { fontSize: 11, color: COLORS.textMuted },
  chatRole: { fontSize: 11, fontWeight: '700', color: COLORS.primary },
  chatPreview: { fontSize: 12.5, color: COLORS.textSecondary, marginTop: 2 },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: COLORS.white, fontSize: 10.5, fontWeight: '800' },
  newRfqBtn: { backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 11, alignItems: 'center' },
  newRfqText: { fontSize: 12.5, fontWeight: '800', color: COLORS.primary },
  card: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.lg, padding: SPACING.md, gap: 6 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rfqNum: { fontSize: 12, fontWeight: '800', color: COLORS.primary },
  title: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  meta: { fontSize: 12, color: COLORS.textSecondary, fontWeight: '600' },
  variant: { fontSize: 11.5, color: COLORS.textMuted },
  quoteBox: { marginTop: 8, backgroundColor: COLORS.blush, borderWidth: 1, borderColor: COLORS.blushBorder, borderRadius: RADII.md, padding: 12, gap: 5 },
  quoteTitle: { fontSize: 13, fontWeight: '800', color: COLORS.text },
  quoteTotal: { fontSize: 15, fontWeight: '900', color: COLORS.primary },
  quoteDetail: { fontSize: 12, color: COLORS.textSecondary },
  quoteActions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  rejectBtn: { flex: 0.7, borderWidth: 1, borderColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4 },
  rejectText: { color: COLORS.primary, fontWeight: '800', fontSize: 12.5 },
  acceptBtn: { flex: 1.3, backgroundColor: COLORS.primary, borderRadius: RADII.md, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  acceptText: { color: COLORS.white, fontWeight: '800', fontSize: 12.5 },
  waiting: { fontSize: 12, fontStyle: 'italic', color: COLORS.textMuted, marginTop: 4 },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  chatModal: { backgroundColor: COLORS.white, borderTopLeftRadius: RADII.xl, borderTopRightRadius: RADII.xl, height: '78%', padding: SPACING.lg, gap: 10 },
  chatModalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderColor: COLORS.border, paddingBottom: 10 },
  chatModalTitle: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  chatModalSub: { fontSize: 11.5, color: COLORS.primary, fontWeight: '700' },
  msgList: { gap: 10, paddingVertical: 8 },
  msgBubble: { maxWidth: '82%', padding: 10, borderRadius: RADII.md, gap: 3 },
  msgMe: { alignSelf: 'flex-end', backgroundColor: COLORS.primary },
  msgThem: { alignSelf: 'flex-start', backgroundColor: COLORS.surfaceMuted },
  msgText: { fontSize: 13.5, color: COLORS.text },
  msgTime: { fontSize: 10, color: COLORS.textMuted, alignSelf: 'flex-end' },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: 8, borderTopWidth: 1, borderColor: COLORS.border, paddingTop: 10 },
  msgInput: { flex: 1, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADII.full, paddingHorizontal: 14, paddingVertical: 9, fontSize: 14 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
});
