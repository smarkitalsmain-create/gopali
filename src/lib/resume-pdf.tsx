import "server-only";
import { Document, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Resume } from "./resume";

const c = { ink: "#0E1A2B", navy: "#1B365D", grey: "#4B5563", line: "#C2A36E", text: "#1F2328" };

const s = StyleSheet.create({
  page: { paddingTop: 40, paddingBottom: 44, paddingHorizontal: 44, fontFamily: "Helvetica", fontSize: 9, color: c.text, lineHeight: 1.45 },
  name: { fontFamily: "Times-Roman", fontSize: 28, lineHeight: 1.15, color: c.ink },
  role: { fontSize: 8, letterSpacing: 1.6, color: c.navy, marginTop: 6, textTransform: "uppercase" },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 8, color: c.grey, fontSize: 8.5 },
  contactItem: { marginRight: 12 },
  rule: { borderBottomWidth: 0.6, borderBottomColor: c.line, marginVertical: 12 },
  h2: { fontSize: 8, letterSpacing: 1.6, color: c.navy, textTransform: "uppercase", marginBottom: 6, fontFamily: "Helvetica-Bold" },
  section: { marginBottom: 12 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  strong: { fontFamily: "Helvetica-Bold", color: c.ink },
  muted: { color: c.grey },
  bullet: { flexDirection: "row", marginTop: 2 },
  dot: { width: 10, color: c.navy },
  cols: { flexDirection: "row", gap: 18 },
  col: { flex: 1 },
  footer: { position: "absolute", bottom: 22, left: 44, right: 44, fontSize: 7, color: c.grey, flexDirection: "row", justifyContent: "space-between" },
});

function Bullets({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((t) => (
        <View key={t} style={s.bullet} wrap={false}>
          <Text style={s.dot}>–</Text>
          <Text style={{ flex: 1 }}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

export function ResumeDocument({ r }: { r: Resume }) {
  return (
    <Document title={`${r.name}, Résumé`} author={r.name} subject={`${r.designation} résumé`} language="en-IN">
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{r.name}</Text>
        <Text style={s.role}>{r.designation} · Finance · Internal Audit · Business Operations</Text>
        <View style={s.contact}>
          <Text style={s.contactItem}>{r.location}</Text>
          <Link src={`mailto:${r.email}`} style={[s.contactItem, { color: c.grey, textDecoration: "none" }]}>{r.email}</Link>
          <Text style={s.contactItem}>{r.linkedin}</Text>
          <Text style={s.contactItem}>{r.website}</Text>
        </View>
        <View style={s.rule} />

        <View style={s.section}>
          <Text style={s.h2} minPresenceAhead={60}>Professional summary</Text>
          <Text>{r.summary}</Text>
        </View>

        <View style={s.section}>
          <Text style={s.h2} minPresenceAhead={60}>Experience</Text>
          {r.experience.map((e) => (
            <View key={e.organisation} style={{ marginBottom: 8 }}>
              <View style={s.row} wrap={false}>
                <Text style={s.strong}>{e.organisation}</Text>
                <Text style={s.muted}>{e.period}</Text>
              </View>
              <Text>
                {e.title}
                {e.department ? `, ${e.department}` : ""}
                {e.location ? ` · ${e.location}` : ""}
              </Text>
              <Bullets items={e.bullets} />
            </View>
          ))}
        </View>

        <View style={s.section}>
          <Text style={s.h2} minPresenceAhead={60}>Audit experience (anonymised)</Text>
          {r.auditExperience.map((a) => (
            <View key={a.title} style={s.bullet} wrap={false}>
              <Text style={s.dot}>–</Text>
              <Text style={{ flex: 1 }}>
                <Text style={s.strong}>{a.title}. </Text>
                {a.line}
              </Text>
            </View>
          ))}
        </View>

        <View style={s.section} break>
          <Text style={s.h2} minPresenceAhead={60}>Education and qualifications</Text>
          {r.education.map((ed) => (
            <View key={ed.institution} style={{ marginBottom: 6 }} wrap={false}>
              <View style={s.row}>
                <Text style={s.strong}>{ed.institution}</Text>
                <Text style={s.muted}>{ed.status ?? ed.period ?? ""}</Text>
              </View>
              <Text>{ed.qualification}</Text>
              {ed.results.map((res) => (
                <Text key={res.title} style={s.muted}>
                  {res.title}, {res.date}
                  {res.score ? `: ${res.score}` : ""}
                  {res.note ? `. ${res.note}` : ""}
                </Text>
              ))}
            </View>
          ))}
          <Text style={s.muted}>Training: {r.training.join("; ")}</Text>
        </View>

        <View style={s.section}>
          <Text style={s.h2} minPresenceAhead={60}>Skills</Text>
          <Text>
            <Text style={s.strong}>Top skills: </Text>
            {r.topSkills.join(", ")}
          </Text>
          {r.skills.map((g) => (
            <Text key={g.group}>
              <Text style={s.strong}>{g.group}: </Text>
              {g.items.join(", ")}
            </Text>
          ))}
          <Text>
            <Text style={s.strong}>Developing: </Text>
            {r.developing.join(", ")}
          </Text>
        </View>

        <View style={s.cols}>
          <View style={s.col}>
            <Text style={s.h2} minPresenceAhead={60}>Achievements</Text>
            <Bullets items={r.achievements} />
          </View>
          <View style={s.col}>
            <Text style={s.h2} minPresenceAhead={60}>Social involvement</Text>
            <Bullets items={r.social} />
            <Text style={[s.h2, { marginTop: 12 }]}>Languages</Text>
            <Text>{r.languages.join(", ")}</Text>
          </View>
        </View>

        <View style={s.footer} fixed>
          <Text>{r.name} · {r.designation}</Text>
          <Text render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
