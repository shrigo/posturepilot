import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { appsecData, frameworkScores, kpiData } from '@/data/mockData';

const styles = StyleSheet.create({
  page: { padding: 36, fontFamily: 'Helvetica', fontSize: 11, color: '#0f172a' },
  h1: { fontSize: 18, fontFamily: 'Helvetica-Bold', marginBottom: 4 },
  muted: { fontSize: 9, color: '#64748b', marginBottom: 16 },
  section: { fontFamily: 'Helvetica-Bold', fontSize: 12, marginTop: 12, marginBottom: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between', borderBottom: '1 solid #e2e8f0', paddingVertical: 6 },
  label: { fontSize: 10 },
  value: { fontSize: 10, fontFamily: 'Helvetica-Bold' },
});

export function ViewReport({ title, generatedAt }: { title: string; generatedAt: string }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.h1}>PosturePilot · {title}</Text>
        <Text style={styles.muted}>Generated {generatedAt}</Text>
        <Text style={styles.section}>Framework scores</Text>
        {frameworkScores.map(f => (
          <View key={f.id} style={styles.row}>
            <Text style={styles.label}>{f.name}</Text>
            <Text style={styles.value}>{f.progress}% · due {f.dueDate}</Text>
          </View>
        ))}
        <Text style={styles.section}>Operations</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Patch SLA</Text>
          <Text style={styles.value}>{kpiData.patchSla}%</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Patch backlog</Text>
          <Text style={styles.value}>{kpiData.patchBacklog} past SLA</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>AppSec critical</Text>
          <Text style={styles.value}>{appsecData.critical} of {appsecData.totalFindings}</Text>
        </View>
      </Page>
    </Document>
  );
}
