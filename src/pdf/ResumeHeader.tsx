import { View, Text, Link } from "@react-pdf/renderer";
import { RESUME } from "../data/resume";

export default function ResumeHeader() {
  const { personal } = RESUME;

  const contacts = [
    {
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
    },
    {
      label: "Phone",
      value: personal.phone,
    },
    {
      label: "GitHub",
      value: "DakaraiMahisa",
      href: personal.github,
    },
    {
      label: "Portfolio",
      value: "dmahisa.me",
      href: personal.portfolio,
    },
    {
      label: "LeetCode",
      value: "DakaraiMahisa",
      href: personal.leetcode,
    },
    {
      label: "HackerRank",
      value: "DakaraiMahisa",
      href: personal.hackerrank,
    },
  ];

  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderBottomColor: "#CBD5E1",
        paddingBottom: 12,
        marginBottom: 16,
      }}
    >
      <View>
        <Text
          style={{
            fontSize: 26,
            lineHeight: 0.8,
            fontWeight: "bold",
            color: "#0F172A",
            marginBottom: 6,
          }}
        >
          {personal.name}
        </Text>

        <Text
          style={{
            fontSize: 13,
            color: "#4F46E5",
            fontWeight: "bold",
          }}
        >
          {personal.title}
        </Text>

        <Text
          style={{
            marginTop: 6,
            fontSize: 10,
            color: "#475569",
            lineHeight: 1.4,
          }}
        >
          Building secure backend systems and production-deployed applications
          using Spring Boot, React, and Google Gemini. Experienced in REST API
          development, database engineering, and cloud deployment.
        </Text>

        {/* Contact Grid */}
        <View
          style={{
            marginTop: 10,
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {contacts.map((item) => (
            <View
              key={item.label}
              style={{
                width: "32%",
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 5,
              }}
            >
              <Text
                style={{
                  fontSize: 9,
                  fontWeight: "bold",
                  color: "#111827",
                  marginRight: 3,
                }}
              >
                {item.label}:
              </Text>

              {item.href ? (
                <Link
                  src={item.href}
                  style={{
                    fontSize: 9,
                    color: "#2563EB",
                    textDecoration: "none",
                  }}
                >
                  {item.value}
                </Link>
              ) : (
                <Text
                  style={{
                    fontSize: 9,
                    color: "#475569",
                  }}
                >
                  {item.value}
                </Text>
              )}
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}
