import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#1a1a1a',
    color: '#FFD700'
  },
  header: {
    marginBottom: 20,
    textAlign: 'center'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#FFD700'
  },
  subtitle: {
    fontSize: 16,
    color: '#FFFFFF'
  },
  section: {
    marginBottom: 20,
    padding: 15,
    border: '1px solid #FFD700',
    borderRadius: 5
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#FFD700'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  label: {
    fontWeight: 'bold',
    color: '#FFFFFF'
  },
  value: {
    color: '#FFD700'
  },
  footer: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 12,
    color: '#FFFFFF'
  },
  transactionId: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#333333',
    textAlign: 'center',
    color: '#FFD700',
    fontWeight: 'bold'
  }
});

const ReservationPDF = ({ reservation }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Hotel Luxury Palace</Text>
        <Text style={styles.subtitle}>Comprobante de Reserva</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detalles de la Reserva</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Habitación:</Text>
          <Text style={styles.value}>{reservation.room}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Check-in:</Text>
          <Text style={styles.value}>{reservation.checkIn}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Check-out:</Text>
          <Text style={styles.value}>{reservation.checkOut}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Huéspedes:</Text>
          <Text style={styles.value}>{reservation.guests}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Noches:</Text>
          <Text style={styles.value}>{reservation.nights}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detalles de Pago</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Método de Pago:</Text>
          <Text style={styles.value}>{reservation.paymentMethod === 'card' ? 'Tarjeta' : 
                                    reservation.paymentMethod === 'yape' ? 'Yape' : 'Efectivo'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Total Pagado:</Text>
          <Text style={styles.value}>${reservation.totalPrice}</Text>
        </View>
      </View>

      <View style={styles.transactionId}>
        <Text>ID de Transacción: {reservation.transactionId}</Text>
      </View>

      <View style={styles.footer}>
        <Text>Gracias por su reserva en Hotel Luxury Palace</Text>
        <Text>Para cualquier consulta, contáctenos a info@luxurypalace.com</Text>
      </View>
    </Page>
  </Document>
);

export default ReservationPDF;