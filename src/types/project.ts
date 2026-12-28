export type ProjectSpec = {
  label: string;
  value: string;
};

export type ProjectInfoDialogProps = {
  title: string;
  meta: string;
  details: string;
  specs: ProjectSpec[];
  openLabel: string;
  closeLabel: string;
};
