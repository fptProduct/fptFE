export interface WidgetItem {
  icon: string;
  nameIcon: string;
  name: string;
  url: string;
  image: string;
  _id: string | undefined;
  position?: number;
  totalViews?: number;
  isShowTotalViews?: boolean;
  isLocked?: boolean;
}
