export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  path: string;
}

export const sections: Section[] = [
  { id: "oil", title: "Põlevkiviõli", subtitle: "Vedelkütus põlevkivist", path: "/oil" },
  { id: "ash", title: "Tuhk", path: "/ash" },
  { id: "semi-coke", title: "Poolkoks", path: "/semi-coke" },
  { id: "gas", title: "Uttegaas", subtitle: "Poolkoksgaas", path: "/gas" },
  { id: "phenol", title: "Fenoolvesi", path: "/phenol" },
];
