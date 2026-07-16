import type { ComponentDoc } from "@/module/types/component-doc";
import { accordionDoc } from "./components/accordion";
import { alertDoc } from "./components/alert";
import { aspectRatioDoc } from "./components/aspect-ratio";
import { buttonDoc } from "./components/button";
import { cardDoc } from "./components/card";
import { avatarProfileDoc } from "./components/avatar";
import { badgeDoc } from "./components/badge";
import { calendarDoc } from "./components/calendar";
import { carouselDoc } from "./components/carousel";
import { chartDoc } from "./components/chart";
import { checkboxDoc } from "./components/checkbox";
import { collapsibleDoc } from "./components/collapsible";
import { commandMenuDoc } from "./components/command-menu";
import { contextMenuDoc } from "./components/context-menu";
import { datePickerDoc } from "./components/date-picker";
import { dialogDoc } from "./components/dialog";
import { drawerDoc } from "./components/drawer";
import { dropdownMenuDoc } from "./components/dropdown-menu";
import { fieldDoc } from "./components/field";
import { fieldLabelDoc } from "./components/field-label";
import { footerDoc } from "./components/footer";
import { terminalCodeDoc } from "./components/get-started";
import { inputGroupDoc } from "./components/input-group";
import { inputNumberDoc } from "./components/input-number";
import { otpInputDoc } from "./components/input-otp";
import { marqueeDoc } from "./components/marquee";
import { navigationMenuDoc } from "./components/navigation-menu";
import { paginationDoc } from "./components/pagination";
import { passwordDoc } from "./components/password";

import { progressDoc } from "./components/progress";
import { rangeSliderDoc } from "./components/range-slider";
import { ratingDoc } from "./components/rating";
import { resizableDoc } from "./components/resizable";
import { scrollAreaDoc } from "./components/scroll-area";
import { searchCommandDoc } from "./components/search-command";
import { selectDoc } from "./components/select";
import { separatorDoc } from "./components/separator";
import { sheetDoc } from "./components/sheet";
import { sidebarDoc } from "./components/sidebar";
import { skeletonDoc } from "./components/skeleton";
import { spinnerDoc } from "./components/spinner";
import { switchDoc } from "./components/switch";
import { tableDoc } from "./components/table";
import { tabsDoc } from "./components/tabs";
import { textareaDoc } from "./components/text-area";
import { themeToggleDoc } from "./components/theme";
import { timelineDoc } from "./components/timeline";
import { toastDoc } from "./components/toast";
import { toggleChipDoc } from "./components/toggle";
import { tooltipDoc } from "./components/tooltip";
import { treeViewDoc } from "./components/tree-view";
import { typographyDoc } from "./components/typography";
import { sidebarProviderDoc } from "./components/provider";
import { breadcrumbDoc } from "./components/breadcrumbs";

export const componentDocs: ComponentDoc[] = [
  accordionDoc,
  alertDoc,
  aspectRatioDoc,
  avatarProfileDoc,
  badgeDoc,
  buttonDoc,
  breadcrumbDoc,
  calendarDoc,
  cardDoc,
  carouselDoc,
  chartDoc,
  checkboxDoc,
  collapsibleDoc,
  commandMenuDoc,
  contextMenuDoc,
  datePickerDoc,
  dialogDoc,
  drawerDoc,
  dropdownMenuDoc,
  fieldDoc,
  fieldLabelDoc,
  footerDoc,
  terminalCodeDoc,
  inputGroupDoc,
  inputNumberDoc,
  otpInputDoc,
  marqueeDoc,
  navigationMenuDoc,
  paginationDoc,
  passwordDoc,
  progressDoc,
  sidebarProviderDoc,
  rangeSliderDoc,
  ratingDoc,
  resizableDoc,
  scrollAreaDoc,
  searchCommandDoc,
  selectDoc,
  separatorDoc,
  sheetDoc,
  sidebarDoc,
  skeletonDoc,
  spinnerDoc,
  switchDoc,
  tableDoc,
  tabsDoc,
  textareaDoc,
  themeToggleDoc,
  timelineDoc,
  toastDoc,
  toggleChipDoc,
  tooltipDoc,
  treeViewDoc,
  typographyDoc
];

export function getComponentDoc(
  slug: string,
): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug);
}
