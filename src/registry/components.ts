import type { ComponentDoc } from "@/registry/types";
import { actionButtonDoc } from "./components/action-button";
import { accordionDoc } from "./components/accordion";
import { alertDoc } from "./components/alert";
import { aspectRatioDoc } from "./components/aspect-ratio";
import { buttonDoc } from "./components/button";
import { branchedMenuDoc } from "./components/branched-menu";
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
import { glassButtonDoc } from "./components/glass-button";
import { terminalPlayDoc } from "./components/terminal-play";
import { terminalCodeDoc } from "./components/terminal-code";
import { inputGroupDoc } from "./components/input-group";
import { inputNumberDoc } from "./components/input-number";
import { otpInputDoc } from "./components/input-otp";
import { keyRevealDoc } from "./components/key-reveal";
import { marqueeDoc } from "./components/marquee";
import { onThisPageDoc } from "./components/on-this-page";
import { navigationMenuDoc } from "./components/navigation-menu";
import { paginationDoc } from "./components/pagination";
import { passwordDoc } from "./components/password";

import { progressDoc } from "./components/progress";
import { rangeSliderDoc } from "./components/range-slider";
import { sliderDoc } from "./components/slider";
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
import { themeToggleDoc } from "./components/theme-toggle";
import { timelineDoc } from "./components/timeline";
import { toastDoc } from "./components/toast";
import { toggleChipDoc } from "./components/toggle-chip";
import { tooltipDoc } from "./components/tooltip";
import { treeViewDoc } from "./components/tree-view";
import { typographyDoc } from "./components/typography";
import { breadcrumbDoc } from "./components/breadcrumb";
import { uploadDoc } from "./components/upload";
import { wavyNavbarDoc } from "./components/wavy-navbar";
export const componentDocs: ComponentDoc[] = [
  branchedMenuDoc,
  accordionDoc,
  actionButtonDoc,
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
  terminalPlayDoc,
  glassButtonDoc,
  inputGroupDoc,
  inputNumberDoc,
  otpInputDoc,
  keyRevealDoc,
  marqueeDoc,
  wavyNavbarDoc,
  navigationMenuDoc,
  onThisPageDoc,
  paginationDoc,
  passwordDoc,
  progressDoc,
  rangeSliderDoc,
  sliderDoc,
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
  typographyDoc,
  uploadDoc,
];

export function getComponentDoc(slug: string): ComponentDoc | undefined {
  return componentDocs.find((doc) => doc.slug === slug);
}
