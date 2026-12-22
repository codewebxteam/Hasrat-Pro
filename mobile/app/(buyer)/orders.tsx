import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Building2,
  CalendarCheck,
  ChevronRight,
  Clock,
  HardHat,
  Home,
  MapPin,
  PackageCheck,
  Stethoscope,
  Truck,
} from 'lucide-react-native';
import { formatINR } from '@/shared';
import { HasratHeader, StatusBadge } from '@/components/common';
import { useDemoStore } from '@/store/demoStore';
import { COLORS, RADII, SPACING } from '@/theme';

type BookingFilter = 'all' | 'doctors' | 'site_visits' | 'contractors' | 'orders';

export default function BuyerOrdersScreen() {
  const router = useRouter();
  const orders = useDemoStore((s) => s.orders);
  const doctorBookings = useDemoStore((s) => s.doctorBookings);
  const siteVisitBookings = useDemoStore((s) => s.siteVisitBookings);
  const contractorBookings = useDemoStore((s) => s.contractorBookings);
  const [filter, setFilter] = useState<BookingFilter>('all');

  const showDoctors = filter === 'all' || filter === 'doctors';
  const showSiteVisits = filter === 'all' || filter === 'site_visits';
  const showContractors = filter === 'all' || filter === 'contractors';
  const showOrders = filter === 'all' || filter === 'orders';

  const totalCount =
    doctorBookings.length + siteVisitBookings.length + contractorBookings.length + orders.length;
  const visibleCount =
    (showDoctors ? doctorBookings.length : 0) +
    (showSiteVisits ? siteVisitBookings.length : 0) +
    (showContractors ? contractorBookings.length : 0) +
    (showOrders ? orders.length : 0);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <HasratHeader showCart={false} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View>
          <Text style={styles.heading}>My Bookings</Text>
          <Text style={styles.sub}>
            Your live doctor appointments, property site visits & service bookings
          </Text>
        </View>

        {/* Category Filter Pills */}
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {(
              [
                ['all', `All (${totalCount})`],
                ['doctors', `Doctor (${doctorBookings.length})`],
                ['site_visits', `Site Visit (${siteVisitBookings.length})`],
                ['contractors', `Contractor & Interior (${contractorBookings.length})`],
                ['orders', `Orders (${orders.length})`],
              ] as const
            ).map(([key, label]) => (
              <Pressable
                key={key}
                onPress={() => setFilter(key)}
                style={[styles.tabPill, filter === key && styles.tabPillActive]}
              >
                <Text style={[styles.tabText, filter === key && styles.tabTextActive]}>
                  {label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {visibleCount === 0 ? (
          <View style={styles.emptyBox}>
            <View style={styles.emptyIcon}>
              <CalendarCheck size={34} color={COLORS.primary} />
            </View>
            <Text style={styles.emptyTitle}>No Bookings Yet</Text>
            <Text style={styles.emptyText}>
              Anything you book — Doctors, Property Site Visits, or Services — will appear right here immediately.
            </Text>
            <View style={styles.emptyActions}>
              <Pressable
                style={styles.primaryBtn}
                onPress={() => router.push('/doctors')}
              >
                <Stethoscope size={15} color={COLORS.white} />
                <Text style={styles.primaryBtnText}>Book Doctor</Text>
              </Pressable>
              <Pressable
                style={styles.secondaryBtn}
                onPress={() => router.push('/property')}
              >
                <Building2 size={15} color={COLORS.primary} />
                <Text style={styles.secondaryBtnText}>Site Visit</Text>
              </Pressable>
            </View>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {/* Doctor Bookings */}
            {showDoctors &&
              doctorBookings.map((db) => (
                <View key={db.id} style={styles.docBookingCard}>
                  <View style={styles.docHeader}>
                    <View style={styles.docIcon}>
                      <Stethoscope size={18} color={COLORS.white} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.docName}>{db.doctorName}</Text>
                      <Text style={styles.docSpec}>
                        {db.specialty} • {db.bookingRef}
                      </Text>
                    </View>
                    <StatusBadge label="CONFIRMED" tone="green" />
                  </View>

                  <View style={styles.docInfoBox}>
                    <Text style={styles.docHosp}>{db.hospitalName}</Text>
                    <View style={styles.metaRow}>
                      <MapPin size={12} color={COLORS.textMuted} />
                      <Text style={styles.docAddr}>{db.hospitalAddress}</Text>
                    </View>
                    <View style={styles.metaRow}>
                      <Clock size={12} color={COLORS.secondary} />
                      <Text style={styles.docTime}>{db.timings} • {db.visitType}</Text>
                    </View>
                  </View>

                  <View style={styles.patientBox}>
                    <Text style={styles.patientText}>
                      Patient: <Text style={styles.bold}>{db.patientName}</Text> ({db.patientPhone})
                    </Text>
                    <Text style={styles.patientAddr}>Address: {db.patientAddress}</Text>
                  </View>

                  <View style={styles.docFooter}>
                    <Text style={styles.docTokenNote}>
                      Token number will be shared shortly
                    </Text>
                    <Text style={styles.grandTotal}>{formatINR(db.fee)}</Text>
                  </View>
                </View>
              ))}

            {/* Property Site Visit Bookings */}
            {showSiteVisits &&
              siteVisitBookings.map((sv) => (
                <Pressable
                  key={sv.id}
                  onPress={() => router.push(`/property/${sv.propertyId}`)}
                  style={styles.svCard}
                >
                  <View style={styles.docHeader}>
                    <View style={styles.svIcon}>
                      <Home size={18} color={COLORS.white} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.docName} numberOfLines={1}>{sv.propertyTitle}</Text>
                      <Text style={styles.svRef}>
                        {sv.propertyType} • {sv.bookingRef}
                      </Text>
                    </View>
                    <StatusBadge label="SITE VISIT" tone="blue" />
                  </View>

                  <View style={styles.docInfoBox}>
                    <View style={styles.metaRow}>
                      <MapPin size={12} color={COLORS.primary} />
                      <Text style={styles.docAddr}>{sv.fullAddress}</Text>
                    </View>
                    <View style={styles.metaRow}>
                      <Clock size={12} color={COLORS.secondary} />
                      <Text style={styles.docTime}>
                        {sv.visitDate} • {sv.timeSlot} ({sv.visitMode})
                      </Text>
                    </View>
                  </View>

                  <View style={styles.patientBox}>
                    <Text style={styles.patientText}>
                      Visitor: <Text style={styles.bold}>{sv.visitorName}</Text> ({sv.visitorPhone})
                    </Text>
                    <Text style={styles.patientAddr}>Pickup / Address: {sv.visitorAddress}</Text>
                  </View>

                  <View style={styles.docFooter}>
                    <Text style={styles.svStatus}>{sv.status}</Text>
                    <Text style={styles.grandTotal}>{sv.priceLabel}</Text>
                  </View>
                </Pressable>
              ))}

            {/* Contractor & Interior Quote Requests */}
            {showContractors &&
              contractorBookings.map((cb) => (
                <View key={cb.id} style={styles.svCard}>
                  <View style={styles.docHeader}>
                    <View style={[styles.svIcon, { backgroundColor: '#D97706' }]}>
                      <HardHat size={18} color={COLORS.white} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.docName}>{cb.contractorName}</Text>
                      <Text style={styles.svRef}>
                        {cb.firmName} • {cb.bookingRef}
                      </Text>
                    </View>
                    <StatusBadge label="QUOTE REQUESTED" tone="amber" />
                  </View>

                  <View style={styles.docInfoBox}>
                    <Text style={styles.docHosp}>
                      {cb.projectType} • Approx. {cb.approxAreaSqFt} sq.ft
                    </Text>
                    <View style={styles.metaRow}>
                      <MapPin size={12} color={COLORS.primary} />
                      <Text style={styles.docAddr}>Site: {cb.siteAddress}</Text>
                    </View>
                    <View style={styles.metaRow}>
                      <Clock size={12} color={COLORS.secondary} />
                      <Text style={styles.docTime}>
                        {cb.visitDate} • {cb.timeSlot}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.patientBox}>
                    <Text style={styles.patientText}>
                      Client: <Text style={styles.bold}>{cb.clientName}</Text> ({cb.clientPhone})
                    </Text>
                  </View>

                  <View style={styles.docFooter}>
                    <Text style={styles.svStatus}>Quotation & callback shortly</Text>
                    <Text style={styles.grandTotal}>{cb.rateLabel}</Text>
                  </View>
                </View>
              ))}

            {/* Service & Product Orders */}
            {showOrders &&
              orders.map((po) => (
                <Pressable
                  key={po.id}
                  onPress={() => router.push(`/orders/${po.id}`)}
                  style={styles.parentCard}
                >
                  <View style={styles.parentHeader}>
                    <View>
                      <Text style={styles.orderNum}>{po.orderNumber}</Text>
                      <Text style={styles.date}>{po.createdAt}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 4 }}>
                      <StatusBadge
                        label={po.classification.replace(/_/g, ' ').toUpperCase()}
                        tone="blue"
                      />
                      <Text style={styles.grandTotal}>{formatINR(po.grandTotal)}</Text>
                    </View>
                  </View>

                  <View style={styles.vendorList}>
                    {po.vendorOrders.map((vo) => (
                      <View key={vo.id} style={styles.vendorRow}>
                        <View style={styles.vendorIcon}>
                          {vo.status === 'dispatched' || vo.status === 'delivered' ? (
                            <Truck size={15} color={COLORS.primary} />
                          ) : (
                            <PackageCheck size={15} color={COLORS.primary} />
                          )}
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.vendorTitle}>
                            {vo.vendorOrderNumber} • {vo.storeName}
                          </Text>
                          <Text style={styles.vendorItems} numberOfLines={1}>
                            {vo.itemsSummary}
                          </Text>
                        </View>
                        <View style={{ alignItems: 'flex-end', gap: 2 }}>
                          <Text style={styles.vendorTotal}>{formatINR(vo.total)}</Text>
                          <StatusBadge
                            label={vo.status.toUpperCase()}
                            tone={
                              vo.status === 'delivered'
                                ? 'green'
                                : vo.status === 'dispatched'
                                ? 'blue'
                                : 'amber'
                            }
                          />
                        </View>
                      </View>
                    ))}
                  </View>

                  <View style={styles.viewDetailsRow}>
                    <Text style={styles.viewDetailsText}>View Details & Invoice</Text>
                    <ChevronRight size={16} color={COLORS.primary} />
                  </View>
                </Pressable>
              ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.md, gap: 12 },
  heading: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  sub: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
  filterRow: { gap: 8, paddingVertical: 2 },
  tabPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: RADII.full,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabPillActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  tabText: { fontSize: 12, fontWeight: '700', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.white },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xxl,
    marginTop: 12,
    gap: 10,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.blush,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text },
  emptyText: {
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
    lineHeight: 19,
  },
  emptyActions: { flexDirection: 'row', gap: 10, marginTop: 6 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: RADII.md,
  },
  primaryBtnText: { color: COLORS.white, fontWeight: '800', fontSize: 13 },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: RADII.md,
  },
  secondaryBtnText: { color: COLORS.primary, fontWeight: '800', fontSize: 13 },
  docBookingCard: {
    borderWidth: 1,
    borderColor: '#BDE5E0',
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  svCard: {
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
    shadowColor: '#0F172A',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  docHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  docIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  svIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docName: { fontSize: 14.5, fontWeight: '800', color: COLORS.text },
  docSpec: { fontSize: 11.5, fontWeight: '700', color: COLORS.secondary, marginTop: 1 },
  svRef: { fontSize: 11.5, fontWeight: '700', color: COLORS.primary, marginTop: 1 },
  docInfoBox: {
    backgroundColor: COLORS.blush,
    borderRadius: RADII.md,
    padding: 10,
    gap: 4,
  },
  docHosp: { fontSize: 13, fontWeight: '800', color: COLORS.primary },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  docAddr: { fontSize: 11.5, color: COLORS.textSecondary, flex: 1 },
  docTime: { fontSize: 11.5, fontWeight: '700', color: COLORS.text },
  patientBox: { gap: 2 },
  patientText: { fontSize: 12, color: COLORS.textSecondary },
  bold: { fontWeight: '800', color: COLORS.text },
  patientAddr: { fontSize: 11.5, color: COLORS.textMuted },
  docFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 8,
  },
  docTokenNote: { fontSize: 11.5, fontWeight: '700', color: COLORS.warning, flex: 1 },
  svStatus: { fontSize: 11.5, fontWeight: '700', color: COLORS.success, flex: 1 },
  parentCard: {
    borderWidth: 1,
    borderColor: COLORS.blushBorder,
    backgroundColor: COLORS.white,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 10,
  },
  parentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingBottom: 10,
  },
  orderNum: { fontSize: 15, fontWeight: '800', color: COLORS.text },
  date: { fontSize: 11.5, color: COLORS.textMuted, marginTop: 2 },
  grandTotal: { fontSize: 16, fontWeight: '900', color: COLORS.primary },
  vendorList: { gap: 8 },
  vendorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.blush,
    borderRadius: RADII.md,
    padding: 10,
  },
  vendorIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vendorTitle: { fontSize: 12.5, fontWeight: '800', color: COLORS.text },
  vendorItems: { fontSize: 11, color: COLORS.textMuted, marginTop: 1 },
  vendorTotal: { fontSize: 12.5, fontWeight: '800', color: COLORS.text },
  viewDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    paddingTop: 4,
  },
  viewDetailsText: { fontSize: 12.5, fontWeight: '700', color: COLORS.primary },
});
