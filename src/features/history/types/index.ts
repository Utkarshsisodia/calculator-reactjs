export interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onRecallExpression: (expression: string, result: string) => void;
}
