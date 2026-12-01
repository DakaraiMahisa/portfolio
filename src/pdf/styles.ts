import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 24,
    fontFamily: "Helvetica",
    fontSize: 9,
    color: "#334155",
    lineHeight: 1.3,
  },

  content: {
    flexDirection: "row",
    marginTop: 12,
    gap: 16,
  },

  sidebar: {
    width: "32%",
    paddingRight: 8,
  },

  main: {
    width: "68%",
  },

  section: {
    marginBottom: 10,
  },

  heading: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 4,
    paddingBottom: 2,
    borderBottomWidth: 1,
    borderBottomColor: "#CBD5E1",
  },

  text: {
    fontSize: 9,
    color: "#475569",
    lineHeight: 1.3,
  },

  small: {
    fontSize: 8,
    color: "#64748B",
    lineHeight: 1.2,
  },

  bold: {
    fontWeight: "bold",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
