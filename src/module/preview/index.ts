import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import {AccordionCollapsedPreview,AccordionDefaultPreview,AccordionDisabledPreview,AccordionMultiplePreview,} from "./accordion/AccordionPreviews";
import { AspectRatioLandscapePreview, AspectRatioSquarePreview, AspectRatioStandardPreview, AspectRatioVideoPreview } from "./aspect-ratio/AspectRatioPreview";
import { PaginationDefaultPreview } from "./pagination/PaginationPreview";
import { PasswordDefaultPreview } from "./password/PasswordPreview";
import { SidebarProviderDefaultPreview } from "./provider/ProviderPreview";
import { RatingInteractivePreview, RatingReadOnlyPreview } from "./rating/RatingPreview";
import { ResizableHorizontalPreview, ResizableNestedPreview, ResizableVerticalPreview } from "./resizable/ResizablePreview";
import { ScrollAreaDefaultPreview } from "./scroll-area/ScrollAreaPreview";
import { SelectDefaultPreview } from "./select/SelectPreview";
import { SeparatorDefaultPreview } from "./separator/SeparatorPreview";
import { SheetDefaultPreview } from "./sheet/SheetPreview";
import { SidebarDefaultPreview } from "./sidebar/SidebarPreview";
import { SkeletonDefaultPreview } from "./skeleton/SkeletonPreview";
import { SpinnerCustomIconPreview, SpinnerDefaultPreview } from "./spinner/SpinnerPreview";
import { SwitchDefaultPreview } from "./switch/SwitchPreview";
import { ThemeToggleDefaultPreview } from "./theme-toggle/ThemeTogglePreview";
import { TimelineDefaultPreview } from "./timeline/TimelinePreview";
import { ToggleChipControlledPreview, ToggleChipDefaultPreview } from "./toggle-chip/ToggleChipPreview";
import { TooltipDefaultPreview, TooltipPositionsPreview } from "./tool-tip/ToolTipPreview";
import { TreeViewDefaultPreview } from "./tree-view/TreeViewPreview";
import { TextDefaultPreview } from "./typography/TypographyPreview";
import { AvatarDefaultPreview, AvatarFallbackPreview} from "./avatar/AvatarPreview";
import { BadgeDefaultPreview,  BadgeVariantsPreview,BadgeSeveritiesPreview, BadgeIconsPreview, BadgeCustomLoadingPreview,} from "./badge/BadgePreview";
import { ButtonDangerPreview, ButtonDefaultPreview, ButtonOutlinePreview, ButtonSizesPreview, ButtonDisabledPreview } from "./button/ButtonPreview";
import { CalendarCustomConfigPreview, CalendarDefaultPreview, CalendarMinMaxPreview, CalendarRangePreview } from "./calendar/CalenderPreview";
import { CardDefaultPreview, CardGlassPreview, CardHorizontalPreview, CardInteractivePreview } from "./card/CardPreview";
import {CarouselAutoplayPreview,CarouselDefaultPreview,CarouselGalleryPreview,CarouselMultiItemPreview} from "./carousel/CarouselPreview";
import { ChartDefaultPreview, ChartSidebarPreview } from "./chart/ChartPreview";
import {CheckboxCardDefaultPreview,CheckboxDisabledPreview,CheckboxWithDescriptionPreview,} from "./checkbox/CheckboxPreview"; 
import { CollapsibleDefaultPreview, CollapsibleStandardPreview } from "./collapsible/CollapsiblePreview";
import {CommandActionsHubPreview,CommandDefaultPreview,CommandControlledPreview,} from "./command-menu/CommandmenuPreview";
import { ContextMenuDefaultPreview, ContextMenuRowsPreview } from "./contextmenu/ContextmenuPreview";
import {DialogControlledPreview,DialogUncontrolledPreview,} from "./dialog/DialogPreview";
import { DrawerDefaultPreview } from "./drawer/DrawerPreview";
import {DropdownDefaultPreview,DropdownStandardPreview,} from "./dropdown-menu/DropdownMenuPreview";
import { FieldLabelDefaultPreview } from "./field-label/FieldlabelPreview";
import { InputGroupDefaultPreview } from "./input-group/InputGroupPreview";
import { InputNumberHorizontalPreview, InputNumberVariantsPreview } from "./input-number/InputNumberPreview";
import {ContainerDefaultPreview,ContainerVerificationPreview,} from "./opt-input/OtpInputPreview";
import { MarqueeAngledPreview, MarqueeDefaultPreview } from "./marquee/MarqueePreview";
import {ProgressAnimatedPreview,ProgressDefaultPreview,} from "./progress/ProgressPreview";
import {RangeSliderControlledPreview,RangeSliderDualPreview,RangeSliderSinglePreview,} from "./range-slider/RangeSliderPreview";
import { TextareaDefaultPreview } from "./text-area/TextAreaPreview";
import {ToastControlledPreview,ToastUncontrolledPreview,} from "./toast/ToastPreview";
import { FieldPreview } from "./field/FieldPreview";


// Accordion Previews
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
} from "./accordion/AccordionPreviews";

// Alert Previews
import {
  AlertDefaultPreview,
  AlertOutlineVariantsPreview,
  AlertSeverityVariantsPreview,
  AlertFeaturesPreview,
  AlertVariantsPreview
} from "./alert/AlertPreview";

// Aspect Ratio Previews
import {
  AspectRatioCinemaPreview,
  AspectRatioDefaultPreview,
  AspectRatioEmbedsPreview,
  AspectRatioLandscapePreview,
  AspectRatioMediaPreview,
  AspectRatioSquarePreview,
  AspectRatioStandardPreview,
  AspectRatioVideoPreview,
} from "./aspect-ratio/AspectRatioPreview";

// Avatar Previews
import {
  AvatarDefaultPreview,
  AvatarDisplayStatesPreview,
  AvatarFallbackPreview,
  AvatarScalesPreview,
} from "./avatar/AvatarPreview";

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
} from "./badge/BadgePreview";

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
} from "./button/ButtonPreview";

// Calendar Previews
import {
  CalendarConstraintsPreview,
  CalendarCustomConfigPreview,
  CalendarDefaultPreview,
  CalendarMinMaxPreview,
  CalendarModesPreview,
  CalendarMultipleMonthsPreview,
  CalendarRangePreview,
} from "./calendar/CalenderPreview";

// Card Previews
import {
  CardDefaultPreview,
  CardGlassPreview,
  CardHorizontalPreview,
  CardInteractivePreview,
  CardLayoutsPreview,
  CardStylesPreview,
} from "./card/CardPreview";

// Carousel Previews
import {
  CarouselArrangementsPreview,
  CarouselAutoplayPreview,
  CarouselDefaultPreview,
  CarouselFeaturesPreview,
  CarouselGalleryPreview,
  CarouselMultiItemPreview,
} from "./carousel/CarouselPreview";

// Chart Previews
import {
  ChartArrangementsPreview,
  ChartMultiPreview,
  ChartSinglePreview,
  ChartTooltipRightPreview,
  ChartTooltipsPreview,
} from "./chart/ChartPreview";

// Checkbox Previews
import {
  CheckboxCardDefaultPreview,
  CheckboxDisabledPreview,

  CheckboxVariantsPreview,
  CheckboxWithDescriptionPreview,
} from "./checkbox/CheckboxPreview";

// Collapsible Previews
import {
  CollapsibleArrangementsPreview,
  CollapsibleDefaultPreview,
  CollapsibleStandardPreview,
} from "./collapsible/CollapsiblePreview";

// Command Menu Previews
import {
  CommandActionsHubPreview,
  CommandControlledPreview,
  CommandDefaultPreview,
  CommandLayoutsActionsPreview,
} from "./command-menu/CommandmenuPreview";

// Context Menu Previews
import {
  ContextMenuArrangementsPreview,
  ContextMenuDefaultPreview,
  ContextMenuRowsPreview,
} from "./contextmenu/ContextmenuPreview";

// Dialog Previews
import {
  DialogArrangementsPreview,
  DialogControlledPreview,
  DialogUncontrolledPreview,
} from "./dialog/DialogPreview";

// Drawer Previews
import {
  DrawerDefaultPreview,
  DrawerSidesPreview,
} from "./drawer/DrawerPreview";

// Dropdown Menu Previews
import {
  DropdownArrangementsPreview,
  DropdownDefaultPreview,
  DropdownStandardPreview,
} from "./dropdown-menu/DropdownMenuPreview";

// Field Label Previews
import {
  FieldLabelDefaultPreview,
  FieldLabelPairingsPreview,
} from "./field-label/FieldlabelPreview";

// Input Group Previews
import {
  InputGroupDefaultPreview,
  InputSizesStatesPreview,
  InputVariantsPreview,
} from "./input-group/InputGroupPreview";

// Input Number Previews
import {
  InputNumberHorizontalPreview,
  InputNumberVariantsPreview,
} from "./input-number/InputNumberPreview";

// Input OTP Previews
import {
  ContainerDefaultPreview,
  ContainerVerificationPreview,
  OtpVariantsPreview,
} from "./otp-input/OtpInputPreview";

// Marquee Previews
import {
  MarqueeAngledPreview,
  MarqueeDefaultPreview,
  MarqueeDirectionsPreview,
  MarqueeVariantsPreview,
} from "./marquee/MarqueePreview";

// Pagination Previews
import {
  PaginationDefaultPreview,
  PaginationLargePreview,
  PaginationSmallPreview,
  PaginationStatesPreview,
} from "./pagination/PaginationPreview";

// Password Previews
import {
  PasswordDefaultPreview,
  PasswordIndicatorsPreview,
  PasswordMediumPreview,
  PasswordStrongPreview,
} from "./password/PasswordPreview";

// Progress Previews
import {
  ProgressAnimatedPreview,
  ProgressDefaultPreview,
  ProgressVariantsPreview,
} from "./progress/ProgressPreview";

// Provider Previews
import { SidebarProviderDefaultPreview, SidebarProviderBasicPreview } from "./provider/ProviderPreview";

// Range Slider Previews
import {
  RangeSliderControlledPreview,
  RangeSliderDualPreview,
  RangeSliderSinglePreview,
  RangeSliderVariantsPreview,
} from "./range-slider/RangeSliderPreview";

// Rating Previews
import {
  RatingInteractivePreview,
  RatingReadOnlyPreview,
  RatingVariantsPreview,
  RatingDefaultPreview,
} from "./rating/RatingPreview";

// Resizable Previews
import {
  ResizableHorizontalPreview,
  ResizableNestedPreview,
  ResizableVariantsPreview,
  ResizableVerticalPreview,
} from "./resizable/ResizablePreview";

// Scroll Area Previews
import {
  ScrollAreaDefaultPreview,
  ScrollAreaDependenciesPreview,
  ScrollAreaReleasesPreview,
  ScrollAreaVariantsPreview,
} from "./scroll-area/ScrollAreaPreview";

// Select Previews
import {
  SelectCountriesPreview,
  SelectDefaultPreview,
  SelectFrameworksPreview,
  SelectVariantsPreview,
} from "./select/SelectPreview";

// Separator Previews
import {
  SeparatorDefaultPreview,
  SeparatorNavigationPreview,
  SeparatorProfilePreview,
  SeparatorVariantsPreview,
} from "./separator/SeparatorPreview";

// Sheet Previews
import {
  SheetDefaultPreview,
  SheetProfilePreview,
  SheetSettingsPreview,
  SheetVariantsPreview,
} from "./sheet/SheetPreview";

// Sidebar Previews
import { SidebarDefaultPreview, SidebarWorkspacePreview, SidebarDashboardPreview, SidebarInteractivePreview } from "./sidebar/SidebarPreview";

// Skeleton Previews
import {
  SkeletonCardPreview,
  SkeletonDefaultPreview,
  SkeletonListPreview,
  SkeletonVariantsPreview,
} from "./skeleton/SkeletonPreview";

// Spinner Previews
import {
  SpinnerCustomIconPreview,
  SpinnerDefaultPreview,
  SpinnerScalesPreview,
  SpinnerSizesPreview,
  SpinnerVariantsPreview,
} from "./spinner/SpinnerPreview";

// Switch Previews
import {
  SwitchDefaultPreview,
  SwitchNotificationsPreview,
  SwitchVariantsPreview,
  SwitchWorkspacePreview,
} from "./switch/SwitchPreview";

// Theme Toggle Previews
import {
  ThemeToggleDashboardPreview,
  ThemeToggleDefaultPreview,
  ThemeToggleSettingsPreview,
  ThemeToggleVariantsPreview,
} from "./theme-toggle/ThemeTogglePreview";

// Timeline Previews
import {
  TimelineDefaultPreview,
  TimelineEducationPreview,
  TimelineProductPreview,
  TimelineVariantsPreview,
} from "./timeline/TimelinePreview";

// Toggle Chip Previews
import {
  ToggleChipControlledPreview,
  ToggleChipDefaultPreview,
  ToggleChipStatusPreview,
  ToggleChipVariantsPreview,
} from "./toggle-chip/ToggleChipPreview";

// Tooltip Previews
import {
  TooltipActionsPreview,
  TooltipDefaultPreview,
  TooltipPositionsPreview,
  TooltipVariantsPreview,
} from "./tool-tip/ToolTipPreview";

// Tree View Previews
import {
  TreeViewDefaultPreview,
  TreeViewDocumentationPreview,
  TreeViewProjectPreview,
  TreeViewVariantsPreview,
} from "./tree-view/TreeViewPreview";

// Typography Previews
import {
  TextArticlePreview,
  TextDefaultPreview,
  TextDocumentationPreview,
  TypographyVariantsPreview,
} from "./typography/TypographyPreview";
import { TextareaVariantsPreview } from "./text-area/TextAreaPreview";
import { ToastControlledPreview, ToastUncontrolledPreview } from "./toast/ToastPreview";

export const previewMap: Record<string, ComponentType> = {
  // Accordion
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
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

  // Context Menu
  "context-menu-default": ContextMenuDefaultPreview,
  "context-menu-rows": ContextMenuRowsPreview,
  "context-menu-arrangements": ContextMenuArrangementsPreview,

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
};
  // Progress
  "progress-default": ProgressDefaultPreview,
  "progress-animated": ProgressAnimatedPreview,
  "progress-variants": ProgressVariantsPreview,

  // Provider
  "sidebar-provider-basic": SidebarProviderBasicPreview,
  "sidebar-provider-default": SidebarProviderDefaultPreview,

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

  // Toast
  "toast-uncontrolled": ToastUncontrolledPreview,
  "toast-controlled": ToastControlledPreview,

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
};
