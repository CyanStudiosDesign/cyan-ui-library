import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
} from "./accordion/AccordionPreviews";
import {
  AspectRatioLandscapePreview,
  AspectRatioSquarePreview,
  AspectRatioStandardPreview,
  AspectRatioVideoPreview,
} from "./aspect-ratio/AspectRatioPreview";
import { PaginationDefaultPreview } from "./pagination/PaginationPreview";
import { PasswordDefaultPreview } from "./password/PasswordPreview";
import { SidebarProviderDefaultPreview } from "./provider/ProviderPreview";
import {
  RatingInteractivePreview,
  RatingReadOnlyPreview,
} from "./rating/RatingPreview";
import {
  ResizableHorizontalPreview,
  ResizableNestedPreview,
  ResizableVerticalPreview,
} from "./resizable/ResizablePreview";
import { ScrollAreaDefaultPreview } from "./scroll-area/ScrollAreaPreview";
import { SelectDefaultPreview } from "./select/SelectPreview";
import { SeparatorDefaultPreview } from "./separator/SeparatorPreview";
import { SheetDefaultPreview, SheetProfilePreview } from "./sheet/SheetPreview";
import { SidebarDefaultPreview } from "./sidebar/SidebarPreview";
import { SkeletonDefaultPreview } from "./skeleton/SkeletonPreview";
import {
  SpinnerCustomIconPreview,
  SpinnerDefaultPreview,
} from "./spinner/SpinnerPreview";
import { SwitchDefaultPreview } from "./switch/SwitchPreview";
import { ThemeToggleDefaultPreview } from "./theme-toggle/ThemeTogglePreview";
import { TimelineDefaultPreview } from "./timeline/TimelinePreview";
import {
  ToggleChipControlledPreview,
  ToggleChipDefaultPreview,
} from "./toggle-chip/ToggleChipPreview";
import {
  TooltipDefaultPreview,
  TooltipPositionsPreview,
} from "./tool-tip/ToolTipPreview";
import { TreeViewDefaultPreview } from "./tree-view/TreeViewPreview";
import { TextDefaultPreview } from "./typography/TypographyPreview";
import {
  AvatarDefaultPreview,
  AvatarFallbackPreview,
} from "./avatar/AvatarPreview";
import {
  BadgeDefaultPreview,
  BadgeVariantsPreview,
  BadgeSeveritiesPreview,
  BadgeIconsPreview,
  BadgeCustomLoadingPreview,
} from "./badge/BadgePreview";
import {
  ButtonDangerPreview,
  ButtonDefaultPreview,
  ButtonOutlinePreview,
  ButtonSizesPreview,
  ButtonDisabledPreview,
} from "./button/ButtonPreview";
import {
  CalendarCustomConfigPreview,
  CalendarDefaultPreview,
  CalendarMinMaxPreview,
  CalendarRangePreview,
} from "./calendar/CalenderPreview";
import {
  CardDefaultPreview,
  CardGlassPreview,
  CardHorizontalPreview,
  CardInteractivePreview,
} from "./card/CardPreview";
import {
  CarouselAutoplayPreview,
  CarouselDefaultPreview,
  CarouselGalleryPreview,
  CarouselMultiItemPreview,
} from "./carousel/CarouselPreview";
import {
  ChartMultiPreview,
  ChartSinglePreview,
  ChartTooltipRightPreview,
} from "./chart/ChartPreview";
import {
  CheckboxCardDefaultPreview,
  CheckboxDisabledPreview,
  CheckboxWithDescriptionPreview,
} from "./checkbox/CheckboxPreview";
import {
  CollapsibleDefaultPreview,
  CollapsibleStandardPreview,
} from "./collapsible/CollapsiblePreview";
import {
  CommandDefaultPreview,
  CommandActionsHubPreview,
  CommandControlledPreview,
} from "./command-menu/CommandmenuPreview";
import {
  ContextMenuDefaultPreview,
  ContextMenuRowsPreview,
} from "./contextmenu/ContextmenuPreview";
import {
  DialogControlledPreview,
  DialogUncontrolledPreview,
} from "./dialog/DialogPreview";
import { DrawerDefaultPreview } from "./drawer/DrawerPreview";
import {
  DropdownDefaultPreview,
  DropdownStandardPreview,
} from "./dropdown-menu/DropdownMenuPreview";
import { FieldLabelDefaultPreview } from "./field-label/FieldlabelPreview";
import { InputGroupDefaultPreview } from "./input-group/InputGroupPreview";
import {
  InputNumberHorizontalPreview,
  InputNumberVariantsPreview,
} from "./input-number/InputNumberPreview";
import {
  ContainerDefaultPreview,
  ContainerVerificationPreview,
} from "./opt-input/OtpInputPreview";
import {
  MarqueeAngledPreview,
  MarqueeDefaultPreview,
} from "./marquee/MarqueePreview";
import {
  ProgressAnimatedPreview,
  ProgressDefaultPreview,
} from "./progress/ProgressPreview";
import {
  RangeSliderControlledPreview,
  RangeSliderDualPreview,
  RangeSliderSinglePreview,
} from "./range-slider/RangeSliderPreview";
import { TextareaDefaultPreview } from "./text-area/TextAreaPreview";
import {
  ToastControlledPreview,
  ToastUncontrolledPreview,
} from "./toast/ToastPreview";

export const previewMap: Record<string, ComponentType> = {
  //Alert
  "alert-default": AlertDefaultPreview,

  //Accordion
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
  "accordion-collapsed": AccordionCollapsedPreview,
  "accordion-disabled": AccordionDisabledPreview,

  //Aspect Ratio
  "aspect-ratio-square": AspectRatioSquarePreview,
  "aspect-ratio-video": AspectRatioVideoPreview,
  "aspect-ratio-default": AspectRatioLandscapePreview,
  "aspect-ratio-classic": AspectRatioStandardPreview,

  //Pagination
  "pagination-basic": PaginationDefaultPreview,

  //Password
  "password-basic": PasswordDefaultPreview,

  //Provider
  "sidebar-provider-basic": SidebarProviderDefaultPreview,

  //Rating
  "rating-interactive": RatingInteractivePreview,
  "rating-static": RatingReadOnlyPreview,

  //Resizable
  "resizable-horizontal": ResizableHorizontalPreview,
  "resizable-vertical": ResizableVerticalPreview,
  "resizable-nested": ResizableNestedPreview,

  //ScrollArea
  "scroll-area-basic": ScrollAreaDefaultPreview,

  //Select
  "select-grouped": SelectDefaultPreview,

  //Separator
  "separator-variants": SeparatorDefaultPreview,

  //Sheet
  "sheet-basic": SheetDefaultPreview,
  "sheet-right-side": SheetProfilePreview,

  //Sidebar
  "sidebar-interactive": SidebarDefaultPreview,

  //Skeleton
  "skeleton-card": SkeletonDefaultPreview,

  //Spinner
  "spinner-basic": SpinnerDefaultPreview,
  "spinner-custom-icon": SpinnerCustomIconPreview,

  // Switch
  "switch-basic": SwitchDefaultPreview,

  //Theme Toggle
  "theme-toggle-basic": ThemeToggleDefaultPreview,

  //Timeline
  "timeline-basic": TimelineDefaultPreview,

  //Toggle Chip
  "chip-uncontrolled": ToggleChipDefaultPreview,
  "chip-controlled": ToggleChipControlledPreview,

  //ToolTip
  "tooltip-basic": TooltipDefaultPreview,
  "tooltip-toolbar": TooltipPositionsPreview,

  //TreeView
  "tree-view-basic": TreeViewDefaultPreview,

  //Typography
  "typography-basic": TextDefaultPreview,

  //Avatar Previews
  "avatar-default": AvatarDefaultPreview,
  "avatar-fallback": AvatarFallbackPreview,

  //Badge Previews
  "badge-default": BadgeDefaultPreview,
  "badge-semantic": BadgeVariantsPreview,
  "badge-severities": BadgeSeveritiesPreview,
  "badge-icons": BadgeIconsPreview,
  "badge-spinner": BadgeCustomLoadingPreview,

  //Button Previews
  "button-default": ButtonDefaultPreview,
  "button-outline": ButtonOutlinePreview,
  "button-danger": ButtonDangerPreview,
  "button-sizes": ButtonSizesPreview,
  "button-disabled": ButtonDisabledPreview,

  // Calendar
  "calendar-single": CalendarDefaultPreview,
  "calendar-international": CalendarCustomConfigPreview,
  "calendar-constrained": CalendarMinMaxPreview,
  "calendar-range": CalendarRangePreview,

  // Card
  "card-default": CardDefaultPreview,
  "card-horizontal": CardHorizontalPreview,
  "card-glass": CardGlassPreview,
  "card-pressable": CardInteractivePreview,

  // Carousel
  "carousel-default": CarouselDefaultPreview,
  "carousel-grid": CarouselMultiItemPreview,
  "carousel-gallery": CarouselGalleryPreview,
  "carousel-autoplay": CarouselAutoplayPreview,

  // Chart
  "chart-single": ChartSinglePreview,
  "chart-multi": ChartMultiPreview,
  "chart-tooltip-right": ChartTooltipRightPreview,

  // Checkbox
  "checkbox-basic": CheckboxWithDescriptionPreview,
  "checkbox-disabled": CheckboxDisabledPreview,
  "checkbox-card": CheckboxCardDefaultPreview,

  // Collapsible
  "collapsible-basic": CollapsibleStandardPreview,
  "collapsible-visible": CollapsibleDefaultPreview,

  // Command
  "command-uncontrolled": CommandDefaultPreview,
  "command-actions": CommandActionsHubPreview,
  "command-controlled": CommandControlledPreview,

  // Context Menu
  // Context Menu
  "context-menu-basic": ContextMenuDefaultPreview,
  "context-menu-table": ContextMenuRowsPreview,

  // Dialog
  "dialog-uncontrolled": DialogUncontrolledPreview,
  "dialog-controlled": DialogControlledPreview,

  // Drawer
  "drawer-basic": DrawerDefaultPreview,
  // Dropdown Menu
  "dropdown-basic": DropdownDefaultPreview,
  "dropdown-complete": DropdownStandardPreview,

  //field label
  "field-label-basic": FieldLabelDefaultPreview,

  // Input Group
  "input-variants": InputGroupDefaultPreview,
  // Input Number
  "input-number-horizontal": InputNumberHorizontalPreview,
  "input-number-variants": InputNumberVariantsPreview,

  // Input OTP
  "otp-four-digit": ContainerDefaultPreview,
  "otp-six-digit": ContainerVerificationPreview,
  // Marquee
  "marquee-basic": MarqueeDefaultPreview,
  "marquee-angled": MarqueeAngledPreview,

  // Progress
  "progress-basic": ProgressDefaultPreview,
  "progress-animated": ProgressAnimatedPreview,

  // Range Slider
  "slider-single": RangeSliderSinglePreview,
  "slider-dual": RangeSliderDualPreview,
  "slider-controlled": RangeSliderControlledPreview,

  // Text Area
  "textarea-basic": TextareaDefaultPreview,

  // Toast
  "toast-uncontrolled": ToastUncontrolledPreview,
  "toast-controlled": ToastControlledPreview,
};
