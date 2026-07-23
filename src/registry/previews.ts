import type { ComponentType } from "react";

// Accordion Previews
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
  AccordionNestedPreview,
} from "./previews/accordion/AccordionPreviews";

// Alert Previews
import {
  AlertDefaultPreview,
  AlertOutlineVariantsPreview,
  AlertSeverityVariantsPreview,
  AlertFeaturesPreview,
  AlertVariantsPreview,
} from "./previews/alert/AlertPreview";

// Aspect Ratio Previews
import {
  AspectRatioCinemaPreview,
  AspectRatioEmbedsPreview,
  AspectRatioLandscapePreview,
  AspectRatioMediaPreview,
  AspectRatioSquarePreview,
  AspectRatioStandardPreview,
  AspectRatioVideoPreview,
} from "./previews/aspect-ratio/AspectRatioPreview";

// Avatar Previews
import {
  AvatarDefaultPreview,
  AvatarDisplayStatesPreview,
  AvatarFallbackPreview,
  AvatarScalesPreview,
} from "./previews/avatar/AvatarPreview";

// Badge Previews
import {
  BadgeColorsStylesPreview,
  BadgeCustomLoadingPreview,
  BadgeDefaultPreview,
  BadgeIconsLoadersPreview,
  BadgeIconsPreview,
  BadgeSeveritiesPreview,
  BadgeSizesPreview,
  BadgeSizesStatesPreview,
  BadgeVariantsPreview,
} from "./previews/badge/BadgePreview";

// Button Previews
import {
  ButtonDangerPreview,
  ButtonDefaultPreview,
  ButtonDisabledPreview,
  ButtonOutlinePreview,
  ButtonSizesPreview,
  ButtonSizesStatesPreview,
  ButtonVariantsCorePreview,
  ButtonVariantsPreview,
  ButtonVariantsSemanticPreview,
} from "./previews/button/ButtonPreview";

// Calendar Previews
import {
  CalendarConstraintsPreview,
  CalendarCustomConfigPreview,
  CalendarDefaultPreview,
  CalendarMinMaxPreview,
  CalendarModesPreview,
  CalendarMultipleMonthsPreview,
  CalendarRangePreview,
} from "./previews/calendar/CalendarPreview";

// Card Previews
import {
  CardDefaultPreview,
  CardGlassPreview,
  CardHorizontalPreview,
  CardInteractivePreview,
  CardLayoutsPreview,
  CardStylesPreview,
} from "./previews/card/CardPreview";

// Carousel Previews
import {
  CarouselArrangementsPreview,
  CarouselAutoplayPreview,
  CarouselDefaultPreview,
  CarouselFeaturesPreview,
  CarouselGalleryPreview,
  CarouselMultiItemPreview,
} from "./previews/carousel/CarouselPreview";

// Chart Previews
import {
  ChartArrangementsPreview,
  ChartMultiPreview,
  ChartSinglePreview,
  ChartTooltipRightPreview,
  ChartTooltipsPreview,
} from "./previews/chart/ChartPreview";

// Checkbox Previews
import {
  CheckboxCardDefaultPreview,
  CheckboxDisabledPreview,
  CheckboxVariantsPreview,
  CheckboxWithDescriptionPreview,
} from "./previews/checkbox/CheckboxPreview";

// Collapsible Previews
import {
  CollapsibleArrangementsPreview,
  CollapsibleDefaultPreview,
  CollapsibleStandardPreview,
} from "./previews/collapsible/CollapsiblePreview";

// Command Menu Previews
import {
  CommandActionsHubPreview,
  CommandControlledPreview,
  CommandDefaultPreview,
  CommandLayoutsActionsPreview,
} from "./previews/command-menu/CommandMenuPreview";

// Search Command Preview
import { SearchCommandDefaultPreview } from "./previews/search-command/SearchCommandPreview";

// Context Menu Previews
import {
  ContextMenuArrangementsPreview,
  ContextMenuDefaultPreview,
  ContextMenuRowsPreview,
} from "./previews/context-menu/ContextMenuPreview";

// Date Picker Previews
import {
  DatePickerConstraintsPreview,
  DatePickerControlledPreview,
  DatePickerDefaultPreview,
} from "./previews/date-picker/DatePickerPreview";

// Dialog Previews
import {
  DialogArrangementsPreview,
  DialogControlledPreview,
  DialogUncontrolledPreview,
} from "./previews/dialog/DialogPreview";

// Drawer Previews
import {
  DrawerDefaultPreview,
  DrawerSidesPreview,
} from "./previews/drawer/DrawerPreview";

// Dropdown Menu Previews
import {
  DropdownArrangementsPreview,
  DropdownDefaultPreview,
  DropdownStandardPreview,
} from "./previews/dropdown-menu/DropdownMenuPreview";

// Field Label Previews
import {
  FieldLabelDefaultPreview,
  FieldLabelPairingsPreview,
} from "./previews/field-label/FieldLabelPreview";

// Footer Previews
import {
  FooterCustomPreview,
  FooterDefaultPreview,
} from "./previews/footer/FooterPreview";

// Input Group Previews
import {
  InputGroupDefaultPreview,
  InputSizesStatesPreview,
  InputVariantsPreview,
} from "./previews/input-group/InputGroupPreview";

// Input Number Previews
import {
  InputNumberHorizontalPreview,
  InputNumberVariantsPreview,
} from "./previews/input-number/InputNumberPreview";

// Input OTP Previews
import {
  ContainerDefaultPreview,
  ContainerVerificationPreview,
  OtpVariantsPreview,
} from "./previews/input-otp/OtpInputPreview";

// Marquee Previews
import {
  MarqueeAngledPreview,
  MarqueeDefaultPreview,
  MarqueeDirectionsPreview,
  MarqueeVariantsPreview,
} from "./previews/marquee/MarqueePreview";

// Navigation Menu Previews
import { NavigationMenuBasicPreview } from "./previews/navigation-menu/NavigationMenuPreview";

// Pagination Previews
import {
  PaginationDefaultPreview,
  PaginationLargePreview,
  PaginationSmallPreview,
  PaginationStatesPreview,
} from "./previews/pagination/PaginationPreview";

// Password Previews
import {
  PasswordDefaultPreview,
  PasswordIndicatorsPreview,
  PasswordMediumPreview,
  PasswordStrongPreview,
} from "./previews/password/PasswordPreview";

// Progress Previews
import {
  ProgressAnimatedPreview,
  ProgressDefaultPreview,
  ProgressVariantsPreview,
} from "./previews/progress/ProgressPreview";

// Range Slider Previews
import {
  RangeSliderControlledPreview,
  RangeSliderDualPreview,
  RangeSliderSinglePreview,
  RangeSliderVariantsPreview,
} from "./previews/range-slider/RangeSliderPreview";

// Rating Previews
import {
  RatingInteractivePreview,
  RatingReadOnlyPreview,
  RatingVariantsPreview,
  RatingDefaultPreview,
} from "./previews/rating/RatingPreview";

// Resizable Previews
import {
  ResizableHorizontalPreview,
  ResizableNestedPreview,
  ResizableVariantsPreview,
  ResizableVerticalPreview,
} from "./previews/resizable/ResizablePreview";

// Scroll Area Previews
import {
  ScrollAreaDefaultPreview,
  ScrollAreaDependenciesPreview,
  ScrollAreaReleasesPreview,
  ScrollAreaVariantsPreview,
} from "./previews/scroll-area/ScrollAreaPreview";

// Select Previews
import {
  SelectCountriesPreview,
  SelectDefaultPreview,
  SelectFrameworksPreview,
  SelectVariantsPreview,
} from "./previews/select/SelectPreview";

// Separator Previews
import {
  SeparatorDefaultPreview,
  SeparatorNavigationPreview,
  SeparatorProfilePreview,
  SeparatorVariantsPreview,
} from "./previews/separator/SeparatorPreview";

// Sheet Previews
import {
  SheetDefaultPreview,
  SheetProfilePreview,
  SheetSettingsPreview,
  SheetVariantsPreview,
} from "./previews/sheet/SheetPreview";

// Sidebar Previews
import {
  SidebarDefaultPreview,
  SidebarWorkspacePreview,
  SidebarDashboardPreview,
  SidebarInteractivePreview,
} from "./previews/sidebar/SidebarPreview";

// Skeleton Previews
import {
  SkeletonCardPreview,
  SkeletonDefaultPreview,
  SkeletonListPreview,
  SkeletonVariantsPreview,
} from "./previews/skeleton/SkeletonPreview";

// Spinner Previews
import {
  SpinnerCustomIconPreview,
  SpinnerDefaultPreview,
  SpinnerScalesPreview,
  SpinnerSizesPreview,
  SpinnerVariantsPreview,
} from "./previews/spinner/SpinnerPreview";

// Switch Previews
import {
  SwitchDefaultPreview,
  SwitchNotificationsPreview,
  SwitchVariantsPreview,
  SwitchWorkspacePreview,
} from "./previews/switch/SwitchPreview";

// Table Previews
import {
  TableDefaultPreview,
  TableInteractivePreview,
} from "./previews/table/TablePreview";

// Tabs Previews
import {
  TabsDefaultPreview,
  TabsManualPreview,
  TabsVerticalPreview,
} from "./previews/tabs/TabsPreview";

// Theme Toggle Previews
import {
  ThemeToggleDashboardPreview,
  ThemeToggleDefaultPreview,
  ThemeToggleSettingsPreview,
  ThemeToggleVariantsPreview,
} from "./previews/theme-toggle/ThemeTogglePreview";

// Timeline Previews
import {
  TimelineDefaultPreview,
  TimelineEducationPreview,
  TimelineProductPreview,
  TimelineVariantsPreview,
} from "./previews/timeline/TimelinePreview";

// Toggle Chip Previews
import {
  ToggleChipControlledPreview,
  ToggleChipDefaultPreview,
  ToggleChipStatusPreview,
  ToggleChipVariantsPreview,
} from "./previews/toggle-chip/ToggleChipPreview";

// Tooltip Previews
import {
  TooltipActionsPreview,
  TooltipDefaultPreview,
  TooltipPositionsPreview,
  TooltipVariantsPreview,
} from "./previews/tooltip/ToolTipPreview";

// Tree View Previews
import {
  TreeViewDefaultPreview,
  TreeViewDocumentationPreview,
  TreeViewProjectPreview,
  TreeViewVariantsPreview,
} from "./previews/tree-view/TreeViewPreview";

// Typography Previews
import {
  TextArticlePreview,
  TextDefaultPreview,
  TextDocumentationPreview,
  TypographyVariantsPreview,
} from "./previews/typography/TypographyPreview";
import { TextareaVariantsPreview } from "./previews/text-area/TextAreaPreview";
import { ToastControlledPreview, ToastUncontrolledPreview } from "./previews/toast/ToastPreview";
import { BreadcrumbAsChildPreview, BreadcrumbCollapsedPreview, BreadcrumbCompletePreview, BreadcrumbDefaultPreview } from "./previews/breadcrumb/BreadcrumbsPreview";
import FieldPreview from "./previews/field/FieldPreview";
import {
  TerminalCodeCustomPreview,
  TerminalCodeDefaultPreview,
} from "./previews/terminal-code/GetStartedPreview";
import {
  UploadDefaultPreview,
  UploadProgressPreview,
  UploadProcessingPreview,
  UploadErrorPreview,
  UploadSuccessPreview,
  UploadAllStatesPreview,
} from "./previews/upload/UploadPreview"; // adjust the path if needed

export const previewMap: Record<string, ComponentType> = {
  // Accordion
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
  "accordion-nested": AccordionNestedPreview,
  "accordion-collapsed": AccordionCollapsedPreview,
  "accordion-disabled": AccordionDisabledPreview,

  // Alert
  "alert-default": AlertDefaultPreview,
  "alert-variants": AlertVariantsPreview,
  "alert-features": AlertFeaturesPreview,
  "alert-severities": AlertSeverityVariantsPreview,
  "alert-outline": AlertOutlineVariantsPreview,

  // Aspect Ratio
  "aspect-ratio-square": AspectRatioSquarePreview,
  "aspect-ratio-video": AspectRatioVideoPreview,
  "aspect-ratio-default": AspectRatioLandscapePreview,
  "aspect-ratio-standard": AspectRatioStandardPreview,
  "aspect-ratio-media": AspectRatioMediaPreview,
  "aspect-ratio-embeds": AspectRatioEmbedsPreview,
  "aspect-ratio-cinema": AspectRatioCinemaPreview,

  // Avatar
  "avatar-default": AvatarDefaultPreview,
  "avatar-fallback": AvatarFallbackPreview,
  "avatar-display-states": AvatarDisplayStatesPreview,
  "avatar-scales": AvatarScalesPreview,

  // Badge
  "badge-default": BadgeDefaultPreview,
  "badge-semantic": BadgeVariantsPreview,
  "badge-severities": BadgeSeveritiesPreview,
  "badge-icons": BadgeIconsPreview,
  "badge-spinner": BadgeCustomLoadingPreview,
  "badge-colors-styles": BadgeColorsStylesPreview,
  "badge-sizes-states": BadgeSizesStatesPreview,
  "badge-icons-loaders": BadgeIconsLoadersPreview,
  "badge-sizes": BadgeSizesPreview,

  // Button
  "button-default": ButtonDefaultPreview,
  "button-outline": ButtonOutlinePreview,
  "button-danger": ButtonDangerPreview,
  "button-sizes": ButtonSizesPreview,
  "button-disabled": ButtonDisabledPreview,
  "button-variants-core": ButtonVariantsCorePreview,
  "button-variants-semantic": ButtonVariantsSemanticPreview,
  "button-sizes-states": ButtonSizesStatesPreview,
  "button-variants": ButtonVariantsPreview,

  // Breadcrumb
  "breadcrumb-default": BreadcrumbDefaultPreview,
  "breadcrumb-complete": BreadcrumbCompletePreview,
  "breadcrumb-collapsed": BreadcrumbCollapsedPreview,
  "breadcrumb-aschild": BreadcrumbAsChildPreview,

  // Calendar
  "calendar-default": CalendarDefaultPreview,
  "calendar-custom-config": CalendarCustomConfigPreview,
  "calendar-min-max": CalendarMinMaxPreview,
  "calendar-range": CalendarRangePreview,
  "calendar-multiple": CalendarMultipleMonthsPreview,
  "calendar-modes": CalendarModesPreview,
  "calendar-preferences": CalendarConstraintsPreview,

  // Card
  "card-default": CardDefaultPreview,
  "card-horizontal": CardHorizontalPreview,
  "card-glass": CardGlassPreview,
  "card-interactive": CardInteractivePreview,
  "card-layouts": CardLayoutsPreview,
  "card-styles": CardStylesPreview,

  // Carousel
  "carousel-default": CarouselDefaultPreview,
  "carousel-multi-item": CarouselMultiItemPreview,
  "carousel-gallery": CarouselGalleryPreview,
  "carousel-autoplay": CarouselAutoplayPreview,
  "carousel-arrangements": CarouselArrangementsPreview,
  "carousel-features": CarouselFeaturesPreview,

  // Chart
  "chart-single": ChartSinglePreview,
  "chart-multi": ChartMultiPreview,
  "chart-tooltip-right": ChartTooltipRightPreview,
  "chart-arrangements": ChartArrangementsPreview,
  "chart-tooltips": ChartTooltipsPreview,

  // Checkbox
  "checkbox-card-default": CheckboxWithDescriptionPreview,
  "checkbox-disabled": CheckboxDisabledPreview,
  "checkbox-with-description": CheckboxCardDefaultPreview,
  "checkbox-variants": CheckboxVariantsPreview,

  // Collapsible
  "collapsible-standard": CollapsibleStandardPreview,
  "collapsible-default": CollapsibleDefaultPreview,
  "collapsible-arrangements": CollapsibleArrangementsPreview,

  // Command Menu
  "command-default": CommandDefaultPreview,
  "command-actions-hub": CommandActionsHubPreview,
  "command-controlled": CommandControlledPreview,
  "command-layouts-actions": CommandLayoutsActionsPreview,

  // Search Command
  "search-command-default": SearchCommandDefaultPreview,

  // Context Menu
  "context-menu-default": ContextMenuDefaultPreview,
  "context-menu-rows": ContextMenuRowsPreview,
  "context-menu-arrangements": ContextMenuArrangementsPreview,

  // Date Picker
  "date-picker-default": DatePickerDefaultPreview,
  "date-picker-controlled": DatePickerControlledPreview,
  "date-picker-constraints": DatePickerConstraintsPreview,

  // Dialog
  "dialog-uncontrolled": DialogUncontrolledPreview,
  "dialog-controlled": DialogControlledPreview,
  "dialog-arrangements": DialogArrangementsPreview,

  // Drawer
  "drawer-default": DrawerDefaultPreview,
  "drawer-sides": DrawerSidesPreview,

  // Dropdown Menu
  "dropdown-default": DropdownDefaultPreview,
  "dropdown-standard": DropdownStandardPreview,
  "dropdown-arrangements": DropdownArrangementsPreview,

  // Field Label
  "field-label-basic": FieldLabelDefaultPreview,
  "field-label-pairings": FieldLabelPairingsPreview,

  // Footer
  "footer-default": FooterDefaultPreview,
  "footer-custom": FooterCustomPreview,

  // Input Group
  "input-group-default": InputGroupDefaultPreview,
  "input-variants": InputVariantsPreview,
  "input-sizes-states": InputSizesStatesPreview,

  // Input Number
  "input-number-horizontal": InputNumberHorizontalPreview,
  "input-number-variants": InputNumberVariantsPreview,

  // Input OTP
  "container-default": ContainerDefaultPreview,
  "container-verification": ContainerVerificationPreview,
  "otp-variants": OtpVariantsPreview,

  // Marquee
  "marquee-basic": MarqueeDefaultPreview,
  "marquee-angled": MarqueeAngledPreview,
  "marquee-variants": MarqueeVariantsPreview,
  "marquee-directions": MarqueeDirectionsPreview,

  // Navigation Menu
  "navigation-menu-basic": NavigationMenuBasicPreview,

  // Pagination
  "pagination-default": PaginationDefaultPreview,
  "pagination-small": PaginationSmallPreview,
  "pagination-large": PaginationLargePreview,
  "pagination-states": PaginationStatesPreview,

  // Password
  "password-default": PasswordDefaultPreview,
  "password-medium": PasswordMediumPreview,
  "password-strong": PasswordStrongPreview,
  "password-indicators": PasswordIndicatorsPreview,

  // Toast
  "toast-uncontrolled": ToastUncontrolledPreview,
  "toast-controlled": ToastControlledPreview,

  // Field
  "field-basic": FieldPreview,
  "field-error": FieldPreview,

  // Terminal Code
  "terminal-code-default": TerminalCodeDefaultPreview,
  "terminal-code-custom": TerminalCodeCustomPreview,

  // Progress
  "progress-default": ProgressDefaultPreview,
  "progress-animated": ProgressAnimatedPreview,
  "progress-variants": ProgressVariantsPreview,

  // Provider

  // Range Slider
  "slider-single": RangeSliderSinglePreview,
  "slider-dual": RangeSliderDualPreview,
  "slider-controlled": RangeSliderControlledPreview,
  "slider-variants": RangeSliderVariantsPreview,

  // Rating
  "rating-interactive": RatingInteractivePreview,
  "rating-readonly": RatingReadOnlyPreview,
  "rating-variants": RatingVariantsPreview,
  "rating-default": RatingDefaultPreview,

  // Resizable Layout
  "resizable-horizontal": ResizableHorizontalPreview,
  "resizable-vertical": ResizableVerticalPreview,
  "resizable-nested": ResizableNestedPreview,
  "resizable-variants": ResizableVariantsPreview,

  // Scroll Area
  "scroll-area-default": ScrollAreaDefaultPreview,
  "scroll-area-releases": ScrollAreaReleasesPreview,
  "scroll-area-dependencies": ScrollAreaDependenciesPreview,
  "scroll-area-variants": ScrollAreaVariantsPreview,

  // Select
  "select-default": SelectDefaultPreview,
  "select-countries": SelectCountriesPreview,
  "select-frameworks": SelectFrameworksPreview,
  "select-variants": SelectVariantsPreview,

  // Separator
  "separator-variants": SeparatorDefaultPreview,
  "separator-navigation": SeparatorNavigationPreview,
  "separator-profile": SeparatorProfilePreview,
  "separator-layout-variants": SeparatorVariantsPreview,

  // Sheet
  "sheet-default": SheetDefaultPreview,
  "sheet-profile": SheetProfilePreview,
  "sheet-settings": SheetSettingsPreview,
  "sheet-variants": SheetVariantsPreview,

  // Sidebar
  "sidebar-interactive": SidebarInteractivePreview,
  "sidebar-default": SidebarDefaultPreview,
  "sidebar-workspace": SidebarWorkspacePreview,
  "sidebar-dashboard": SidebarDashboardPreview,

  // Skeleton
  "skeleton-card": SkeletonDefaultPreview,
  "skeleton-item-card": SkeletonCardPreview,
  "skeleton-list": SkeletonListPreview,
  "skeleton-variants": SkeletonVariantsPreview,

  // Spinner
  "spinner-basic": SpinnerDefaultPreview,
  "spinner-custom-icon": SpinnerCustomIconPreview,
  "spinner-sizes": SpinnerSizesPreview,
  "spinner-variants": SpinnerVariantsPreview,
  "spinner-scales": SpinnerScalesPreview,

  // Switch
  "switch-default": SwitchDefaultPreview,
  "switch-notifications": SwitchNotificationsPreview,
  "switch-workspace": SwitchWorkspacePreview,
  "switch-variants": SwitchVariantsPreview,

  // Table
  "table-default": TableDefaultPreview,
  "table-interactive": TableInteractivePreview,

  // Tabs
  "tabs-default": TabsDefaultPreview,
  "tabs-vertical": TabsVerticalPreview,
  "tabs-manual": TabsManualPreview,

  // Text Area
  "textarea-default": TextareaVariantsPreview,

  // Theme Toggle
  "theme-toggle-default": ThemeToggleDefaultPreview,
  "theme-toggle-settings": ThemeToggleSettingsPreview,
  "theme-toggle-dashboard": ThemeToggleDashboardPreview,
  "theme-toggle-variants": ThemeToggleVariantsPreview,

  // Timeline
  "timeline-default": TimelineDefaultPreview,
  "timeline-product": TimelineProductPreview,
  "timeline-education": TimelineEducationPreview,
  "timeline-variants": TimelineVariantsPreview,

  // Toggle Chip
  "toggle-chip-default": ToggleChipDefaultPreview,
  "toggle-chip-controlled": ToggleChipControlledPreview,
  "toggle-chip-status": ToggleChipStatusPreview,
  "toggle-chip-variants": ToggleChipVariantsPreview,

  // Tooltip
  "tooltip-basic": TooltipDefaultPreview,
  "tooltip-toolbar": TooltipPositionsPreview,
  "tooltip-actions": TooltipActionsPreview,
  "tooltip-variants": TooltipVariantsPreview,

  // Tree View
  "tree-view-basic": TreeViewDefaultPreview,
  "tree-view-project": TreeViewProjectPreview,
  "tree-view-documentation": TreeViewDocumentationPreview,
  "tree-view-variants": TreeViewVariantsPreview,

  // Typography
  "typography-basic": TextDefaultPreview,
  "typography-article": TextArticlePreview,
  "typography-documentation": TextDocumentationPreview,
  "typography-variants": TypographyVariantsPreview,

  // Upload
"upload-default": UploadDefaultPreview,
"upload-progress": UploadProgressPreview,
"upload-processing": UploadProcessingPreview,
"upload-error": UploadErrorPreview,
"upload-success": UploadSuccessPreview,
"upload-all-states": UploadAllStatesPreview,
};
