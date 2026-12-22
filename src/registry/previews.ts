import { lazy, type ComponentType, type LazyExoticComponent } from "react";

type PreviewComponent = LazyExoticComponent<ComponentType>;

const AccordionCollapsedPreview = lazy(() =>
  import("./previews/accordion/AccordionPreviews").then((module) => ({ default: module.AccordionCollapsedPreview })),
);

const AccordionDefaultPreview = lazy(() =>
  import("./previews/accordion/AccordionPreviews").then((module) => ({ default: module.AccordionDefaultPreview })),
);

const AccordionDisabledPreview = lazy(() =>
  import("./previews/accordion/AccordionPreviews").then((module) => ({ default: module.AccordionDisabledPreview })),
);

const AccordionMultiplePreview = lazy(() =>
  import("./previews/accordion/AccordionPreviews").then((module) => ({ default: module.AccordionMultiplePreview })),
);

const AccordionNestedPreview = lazy(() =>
  import("./previews/accordion/AccordionPreviews").then((module) => ({ default: module.AccordionNestedPreview })),
);

const AlertDefaultPreview = lazy(() =>
  import("./previews/alert/AlertPreview").then((module) => ({ default: module.AlertDefaultPreview })),
);

const AlertOutlineVariantsPreview = lazy(() =>
  import("./previews/alert/AlertPreview").then((module) => ({ default: module.AlertOutlineVariantsPreview })),
);

const AlertSeverityVariantsPreview = lazy(() =>
  import("./previews/alert/AlertPreview").then((module) => ({ default: module.AlertSeverityVariantsPreview })),
);

const AlertFeaturesPreview = lazy(() =>
  import("./previews/alert/AlertPreview").then((module) => ({ default: module.AlertFeaturesPreview })),
);

const AlertVariantsPreview = lazy(() =>
  import("./previews/alert/AlertPreview").then((module) => ({ default: module.AlertVariantsPreview })),
);

const AspectRatioCinemaPreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioCinemaPreview })),
);

const AspectRatioEmbedsPreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioEmbedsPreview })),
);

const AspectRatioLandscapePreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioLandscapePreview })),
);

const AspectRatioMediaPreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioMediaPreview })),
);

const AspectRatioSquarePreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioSquarePreview })),
);

const AspectRatioStandardPreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioStandardPreview })),
);

const AspectRatioVideoPreview = lazy(() =>
  import("./previews/aspect-ratio/AspectRatioPreview").then((module) => ({ default: module.AspectRatioVideoPreview })),
);

const AvatarDefaultPreview = lazy(() =>
  import("./previews/avatar/AvatarPreview").then((module) => ({ default: module.AvatarDefaultPreview })),
);

const AvatarDisplayStatesPreview = lazy(() =>
  import("./previews/avatar/AvatarPreview").then((module) => ({ default: module.AvatarDisplayStatesPreview })),
);

const AvatarFallbackPreview = lazy(() =>
  import("./previews/avatar/AvatarPreview").then((module) => ({ default: module.AvatarFallbackPreview })),
);

const AvatarScalesPreview = lazy(() =>
  import("./previews/avatar/AvatarPreview").then((module) => ({ default: module.AvatarScalesPreview })),
);

const BadgeColorsStylesPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeColorsStylesPreview })),
);

const BadgeCustomLoadingPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeCustomLoadingPreview })),
);

const BadgeDefaultPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeDefaultPreview })),
);

const BadgeIconsLoadersPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeIconsLoadersPreview })),
);

const BadgeIconsPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeIconsPreview })),
);

const BadgeSeveritiesPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeSeveritiesPreview })),
);

const BadgeSizesPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeSizesPreview })),
);

const BadgeSizesStatesPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeSizesStatesPreview })),
);

const BadgeVariantsPreview = lazy(() =>
  import("./previews/badge/BadgePreview").then((module) => ({ default: module.BadgeVariantsPreview })),
);

const ButtonDangerPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonDangerPreview })),
);

const ButtonDefaultPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonDefaultPreview })),
);

const ButtonDisabledPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonDisabledPreview })),
);

const ButtonOutlinePreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonOutlinePreview })),
);

const ButtonSizesPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonSizesPreview })),
);

const ButtonSizesStatesPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonSizesStatesPreview })),
);

const ButtonVariantsCorePreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonVariantsCorePreview })),
);

const ButtonVariantsPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonVariantsPreview })),
);

const ButtonVariantsSemanticPreview = lazy(() =>
  import("./previews/button/ButtonPreview").then((module) => ({ default: module.ButtonVariantsSemanticPreview })),
);

const CalendarConstraintsPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarConstraintsPreview })),
);

const CalendarCustomConfigPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarCustomConfigPreview })),
);

const CalendarDefaultPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarDefaultPreview })),
);

const CalendarMinMaxPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarMinMaxPreview })),
);

const CalendarModesPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarModesPreview })),
);

const CalendarMultipleMonthsPreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarMultipleMonthsPreview })),
);

const CalendarRangePreview = lazy(() =>
  import("./previews/calendar/CalendarPreview").then((module) => ({ default: module.CalendarRangePreview })),
);

const CardDefaultPreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardDefaultPreview })),
);

const CardGlassPreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardGlassPreview })),
);

const CardHorizontalPreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardHorizontalPreview })),
);

const CardInteractivePreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardInteractivePreview })),
);

const CardLayoutsPreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardLayoutsPreview })),
);

const CardStylesPreview = lazy(() =>
  import("./previews/card/CardPreview").then((module) => ({ default: module.CardStylesPreview })),
);

const CarouselArrangementsPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselArrangementsPreview })),
);

const CarouselAutoplayPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselAutoplayPreview })),
);

const CarouselDefaultPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselDefaultPreview })),
);

const CarouselFeaturesPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselFeaturesPreview })),
);

const CarouselGalleryPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselGalleryPreview })),
);

const CarouselMultiItemPreview = lazy(() =>
  import("./previews/carousel/CarouselPreview").then((module) => ({ default: module.CarouselMultiItemPreview })),
);

const ChartArrangementsPreview = lazy(() =>
  import("./previews/chart/ChartPreview").then((module) => ({ default: module.ChartArrangementsPreview })),
);

const ChartMultiPreview = lazy(() =>
  import("./previews/chart/ChartPreview").then((module) => ({ default: module.ChartMultiPreview })),
);

const ChartSinglePreview = lazy(() =>
  import("./previews/chart/ChartPreview").then((module) => ({ default: module.ChartSinglePreview })),
);

const ChartTooltipRightPreview = lazy(() =>
  import("./previews/chart/ChartPreview").then((module) => ({ default: module.ChartTooltipRightPreview })),
);

const ChartTooltipsPreview = lazy(() =>
  import("./previews/chart/ChartPreview").then((module) => ({ default: module.ChartTooltipsPreview })),
);

const CheckboxCardDefaultPreview = lazy(() =>
  import("./previews/checkbox/CheckboxPreview").then((module) => ({ default: module.CheckboxCardDefaultPreview })),
);

const CheckboxDisabledPreview = lazy(() =>
  import("./previews/checkbox/CheckboxPreview").then((module) => ({ default: module.CheckboxDisabledPreview })),
);

const CheckboxVariantsPreview = lazy(() =>
  import("./previews/checkbox/CheckboxPreview").then((module) => ({ default: module.CheckboxVariantsPreview })),
);

const CheckboxWithDescriptionPreview = lazy(() =>
  import("./previews/checkbox/CheckboxPreview").then((module) => ({ default: module.CheckboxWithDescriptionPreview })),
);

const CollapsibleArrangementsPreview = lazy(() =>
  import("./previews/collapsible/CollapsiblePreview").then((module) => ({ default: module.CollapsibleArrangementsPreview })),
);

const CollapsibleDefaultPreview = lazy(() =>
  import("./previews/collapsible/CollapsiblePreview").then((module) => ({ default: module.CollapsibleDefaultPreview })),
);

const CollapsibleStandardPreview = lazy(() =>
  import("./previews/collapsible/CollapsiblePreview").then((module) => ({ default: module.CollapsibleStandardPreview })),
);

const CommandActionsHubPreview = lazy(() =>
  import("./previews/command-menu/CommandMenuPreview").then((module) => ({ default: module.CommandActionsHubPreview })),
);

const CommandControlledPreview = lazy(() =>
  import("./previews/command-menu/CommandMenuPreview").then((module) => ({ default: module.CommandControlledPreview })),
);

const CommandDefaultPreview = lazy(() =>
  import("./previews/command-menu/CommandMenuPreview").then((module) => ({ default: module.CommandDefaultPreview })),
);

const CommandLayoutsActionsPreview = lazy(() =>
  import("./previews/command-menu/CommandMenuPreview").then((module) => ({ default: module.CommandLayoutsActionsPreview })),
);

const SearchCommandDefaultPreview = lazy(() =>
  import("./previews/search-command/SearchCommandPreview").then((module) => ({ default: module.SearchCommandDefaultPreview })),
);

const ContextMenuArrangementsPreview = lazy(() =>
  import("./previews/context-menu/ContextMenuPreview").then((module) => ({ default: module.ContextMenuArrangementsPreview })),
);

const ContextMenuDefaultPreview = lazy(() =>
  import("./previews/context-menu/ContextMenuPreview").then((module) => ({ default: module.ContextMenuDefaultPreview })),
);

const ContextMenuRowsPreview = lazy(() =>
  import("./previews/context-menu/ContextMenuPreview").then((module) => ({ default: module.ContextMenuRowsPreview })),
);

const DatePickerConstraintsPreview = lazy(() =>
  import("./previews/date-picker/DatePickerPreview").then((module) => ({ default: module.DatePickerConstraintsPreview })),
);

const DatePickerControlledPreview = lazy(() =>
  import("./previews/date-picker/DatePickerPreview").then((module) => ({ default: module.DatePickerControlledPreview })),
);

const DatePickerDefaultPreview = lazy(() =>
  import("./previews/date-picker/DatePickerPreview").then((module) => ({ default: module.DatePickerDefaultPreview })),
);

const DialogArrangementsPreview = lazy(() =>
  import("./previews/dialog/DialogPreview").then((module) => ({ default: module.DialogArrangementsPreview })),
);

const DialogControlledPreview = lazy(() =>
  import("./previews/dialog/DialogPreview").then((module) => ({ default: module.DialogControlledPreview })),
);

const DialogUncontrolledPreview = lazy(() =>
  import("./previews/dialog/DialogPreview").then((module) => ({ default: module.DialogUncontrolledPreview })),
);

const DrawerDefaultPreview = lazy(() =>
  import("./previews/drawer/DrawerPreview").then((module) => ({ default: module.DrawerDefaultPreview })),
);

const DrawerSidesPreview = lazy(() =>
  import("./previews/drawer/DrawerPreview").then((module) => ({ default: module.DrawerSidesPreview })),
);

const DropdownArrangementsPreview = lazy(() =>
  import("./previews/dropdown-menu/DropdownMenuPreview").then((module) => ({ default: module.DropdownArrangementsPreview })),
);

const DropdownDefaultPreview = lazy(() =>
  import("./previews/dropdown-menu/DropdownMenuPreview").then((module) => ({ default: module.DropdownDefaultPreview })),
);

const DropdownStandardPreview = lazy(() =>
  import("./previews/dropdown-menu/DropdownMenuPreview").then((module) => ({ default: module.DropdownStandardPreview })),
);

const FieldLabelDefaultPreview = lazy(() =>
  import("./previews/field-label/FieldLabelPreview").then((module) => ({ default: module.FieldLabelDefaultPreview })),
);

const FieldLabelPairingsPreview = lazy(() =>
  import("./previews/field-label/FieldLabelPreview").then((module) => ({ default: module.FieldLabelPairingsPreview })),
);

const FooterCustomPreview = lazy(() =>
  import("./previews/footer/FooterPreview").then((module) => ({ default: module.FooterCustomPreview })),
);

const FooterDefaultPreview = lazy(() =>
  import("./previews/footer/FooterPreview").then((module) => ({ default: module.FooterDefaultPreview })),
);

const InputGroupDefaultPreview = lazy(() =>
  import("./previews/input-group/InputGroupPreview").then((module) => ({ default: module.InputGroupDefaultPreview })),
);

const InputSizesStatesPreview = lazy(() =>
  import("./previews/input-group/InputGroupPreview").then((module) => ({ default: module.InputSizesStatesPreview })),
);

const InputVariantsPreview = lazy(() =>
  import("./previews/input-group/InputGroupPreview").then((module) => ({ default: module.InputVariantsPreview })),
);

const WavyNavbarPreview = lazy(() =>
  import("./previews/wavy-navbar/WavyNavbarPreview").then((module) => ({ default: module.WavyNavbarPreview })),
);

const GlassButtonPreview = lazy(() =>
  import("./previews/glass-button/GlassButtonPreview").then((module) => ({ default: module.GlassButtonPreview })),
);

const TerminalPlayDefaultPreview = lazy(() =>
  import("./previews/terminal-play/TerminalPlayPreview").then((module) => ({ default: module.TerminalPlayDefaultPreview })),
);

const ActionButtonDefaultPreview = lazy(() =>
  import("./previews/action-button/ActionButtonPreview").then((module) => ({ default: module.ActionButtonDefaultPreview })),
);

const BranchedMenuDefaultPreview = lazy(() =>
  import("./previews/branched-menu/BranchedMenuPreview").then((module) => ({ default: module.BranchedMenuDefaultPreview })),
);

const KeyRevealTogglePreview = lazy(() =>
  import("./previews/key-reveal/KeyRevealPreview").then((module) => ({ default: module.KeyRevealTogglePreview })),
);

const InputNumberHorizontalPreview = lazy(() =>
  import("./previews/input-number/InputNumberPreview").then((module) => ({ default: module.InputNumberHorizontalPreview })),
);

const InputNumberVariantsPreview = lazy(() =>
  import("./previews/input-number/InputNumberPreview").then((module) => ({ default: module.InputNumberVariantsPreview })),
);

const ContainerDefaultPreview = lazy(() =>
  import("./previews/input-otp/OtpInputPreview").then((module) => ({ default: module.ContainerDefaultPreview })),
);

const ContainerVerificationPreview = lazy(() =>
  import("./previews/input-otp/OtpInputPreview").then((module) => ({ default: module.ContainerVerificationPreview })),
);

const OtpVariantsPreview = lazy(() =>
  import("./previews/input-otp/OtpInputPreview").then((module) => ({ default: module.OtpVariantsPreview })),
);

const MarqueeAngledPreview = lazy(() =>
  import("./previews/marquee/MarqueePreview").then((module) => ({ default: module.MarqueeAngledPreview })),
);

const MarqueeDefaultPreview = lazy(() =>
  import("./previews/marquee/MarqueePreview").then((module) => ({ default: module.MarqueeDefaultPreview })),
);

const MarqueeDirectionsPreview = lazy(() =>
  import("./previews/marquee/MarqueePreview").then((module) => ({ default: module.MarqueeDirectionsPreview })),
);

const MarqueeVariantsPreview = lazy(() =>
  import("./previews/marquee/MarqueePreview").then((module) => ({ default: module.MarqueeVariantsPreview })),
);

const NavigationMenuBasicPreview = lazy(() =>
  import("./previews/navigation-menu/NavigationMenuPreview").then((module) => ({ default: module.NavigationMenuBasicPreview })),
);

const PaginationDefaultPreview = lazy(() =>
  import("./previews/pagination/PaginationPreview").then((module) => ({ default: module.PaginationDefaultPreview })),
);

const PaginationLargePreview = lazy(() =>
  import("./previews/pagination/PaginationPreview").then((module) => ({ default: module.PaginationLargePreview })),
);

const PaginationSmallPreview = lazy(() =>
  import("./previews/pagination/PaginationPreview").then((module) => ({ default: module.PaginationSmallPreview })),
);

const PaginationStatesPreview = lazy(() =>
  import("./previews/pagination/PaginationPreview").then((module) => ({ default: module.PaginationStatesPreview })),
);

const PasswordDefaultPreview = lazy(() =>
  import("./previews/password/PasswordPreview").then((module) => ({ default: module.PasswordDefaultPreview })),
);

const PasswordIndicatorsPreview = lazy(() =>
  import("./previews/password/PasswordPreview").then((module) => ({ default: module.PasswordIndicatorsPreview })),
);

const PasswordMediumPreview = lazy(() =>
  import("./previews/password/PasswordPreview").then((module) => ({ default: module.PasswordMediumPreview })),
);

const PasswordStrongPreview = lazy(() =>
  import("./previews/password/PasswordPreview").then((module) => ({ default: module.PasswordStrongPreview })),
);

const ProgressAnimatedPreview = lazy(() =>
  import("./previews/progress/ProgressPreview").then((module) => ({ default: module.ProgressAnimatedPreview })),
);

const ProgressDefaultPreview = lazy(() =>
  import("./previews/progress/ProgressPreview").then((module) => ({ default: module.ProgressDefaultPreview })),
);

const ProgressVariantsPreview = lazy(() =>
  import("./previews/progress/ProgressPreview").then((module) => ({ default: module.ProgressVariantsPreview })),
);

const RangeSliderControlledPreview = lazy(() =>
  import("./previews/range-slider/RangeSliderPreview").then((module) => ({ default: module.RangeSliderControlledPreview })),
);

const RangeSliderDualPreview = lazy(() =>
  import("./previews/range-slider/RangeSliderPreview").then((module) => ({ default: module.RangeSliderDualPreview })),
);

const RangeSliderSinglePreview = lazy(() =>
  import("./previews/range-slider/RangeSliderPreview").then((module) => ({ default: module.RangeSliderSinglePreview })),
);

const RangeSliderVariantsPreview = lazy(() =>
  import("./previews/range-slider/RangeSliderPreview").then((module) => ({ default: module.RangeSliderVariantsPreview })),
);

const SliderPreview = lazy(() =>
  import("./previews/slider/SliderPreview").then((module) => ({ default: module.SliderPreview })),
);

const RatingInteractivePreview = lazy(() =>
  import("./previews/rating/RatingPreview").then((module) => ({ default: module.RatingInteractivePreview })),
);

const RatingReadOnlyPreview = lazy(() =>
  import("./previews/rating/RatingPreview").then((module) => ({ default: module.RatingReadOnlyPreview })),
);

const RatingVariantsPreview = lazy(() =>
  import("./previews/rating/RatingPreview").then((module) => ({ default: module.RatingVariantsPreview })),
);

const RatingDefaultPreview = lazy(() =>
  import("./previews/rating/RatingPreview").then((module) => ({ default: module.RatingDefaultPreview })),
);

const ResizableHorizontalPreview = lazy(() =>
  import("./previews/resizable/ResizablePreview").then((module) => ({ default: module.ResizableHorizontalPreview })),
);

const ResizableNestedPreview = lazy(() =>
  import("./previews/resizable/ResizablePreview").then((module) => ({ default: module.ResizableNestedPreview })),
);

const ResizableVariantsPreview = lazy(() =>
  import("./previews/resizable/ResizablePreview").then((module) => ({ default: module.ResizableVariantsPreview })),
);

const ResizableVerticalPreview = lazy(() =>
  import("./previews/resizable/ResizablePreview").then((module) => ({ default: module.ResizableVerticalPreview })),
);

const ScrollAreaDefaultPreview = lazy(() =>
  import("./previews/scroll-area/ScrollAreaPreview").then((module) => ({ default: module.ScrollAreaDefaultPreview })),
);

const ScrollAreaDependenciesPreview = lazy(() =>
  import("./previews/scroll-area/ScrollAreaPreview").then((module) => ({ default: module.ScrollAreaDependenciesPreview })),
);

const ScrollAreaReleasesPreview = lazy(() =>
  import("./previews/scroll-area/ScrollAreaPreview").then((module) => ({ default: module.ScrollAreaReleasesPreview })),
);

const ScrollAreaVariantsPreview = lazy(() =>
  import("./previews/scroll-area/ScrollAreaPreview").then((module) => ({ default: module.ScrollAreaVariantsPreview })),
);

const SelectCountriesPreview = lazy(() =>
  import("./previews/select/SelectPreview").then((module) => ({ default: module.SelectCountriesPreview })),
);

const SelectDefaultPreview = lazy(() =>
  import("./previews/select/SelectPreview").then((module) => ({ default: module.SelectDefaultPreview })),
);

const SelectFrameworksPreview = lazy(() =>
  import("./previews/select/SelectPreview").then((module) => ({ default: module.SelectFrameworksPreview })),
);

const SelectVariantsPreview = lazy(() =>
  import("./previews/select/SelectPreview").then((module) => ({ default: module.SelectVariantsPreview })),
);

const SeparatorDefaultPreview = lazy(() =>
  import("./previews/separator/SeparatorPreview").then((module) => ({ default: module.SeparatorDefaultPreview })),
);

const SeparatorNavigationPreview = lazy(() =>
  import("./previews/separator/SeparatorPreview").then((module) => ({ default: module.SeparatorNavigationPreview })),
);

const SeparatorProfilePreview = lazy(() =>
  import("./previews/separator/SeparatorPreview").then((module) => ({ default: module.SeparatorProfilePreview })),
);

const SeparatorVariantsPreview = lazy(() =>
  import("./previews/separator/SeparatorPreview").then((module) => ({ default: module.SeparatorVariantsPreview })),
);

const SheetDefaultPreview = lazy(() =>
  import("./previews/sheet/SheetPreview").then((module) => ({ default: module.SheetDefaultPreview })),
);

const SheetProfilePreview = lazy(() =>
  import("./previews/sheet/SheetPreview").then((module) => ({ default: module.SheetProfilePreview })),
);

const SheetSettingsPreview = lazy(() =>
  import("./previews/sheet/SheetPreview").then((module) => ({ default: module.SheetSettingsPreview })),
);

const SheetVariantsPreview = lazy(() =>
  import("./previews/sheet/SheetPreview").then((module) => ({ default: module.SheetVariantsPreview })),
);

const SidebarDefaultPreview = lazy(() =>
  import("./previews/sidebar/SidebarPreview").then((module) => ({ default: module.SidebarDefaultPreview })),
);

const SidebarWorkspacePreview = lazy(() =>
  import("./previews/sidebar/SidebarPreview").then((module) => ({ default: module.SidebarWorkspacePreview })),
);

const SidebarDashboardPreview = lazy(() =>
  import("./previews/sidebar/SidebarPreview").then((module) => ({ default: module.SidebarDashboardPreview })),
);

const SidebarInteractivePreview = lazy(() =>
  import("./previews/sidebar/SidebarPreview").then((module) => ({ default: module.SidebarInteractivePreview })),
);

const SkeletonCardPreview = lazy(() =>
  import("./previews/skeleton/SkeletonPreview").then((module) => ({ default: module.SkeletonCardPreview })),
);

const SkeletonDefaultPreview = lazy(() =>
  import("./previews/skeleton/SkeletonPreview").then((module) => ({ default: module.SkeletonDefaultPreview })),
);

const SkeletonListPreview = lazy(() =>
  import("./previews/skeleton/SkeletonPreview").then((module) => ({ default: module.SkeletonListPreview })),
);

const SkeletonVariantsPreview = lazy(() =>
  import("./previews/skeleton/SkeletonPreview").then((module) => ({ default: module.SkeletonVariantsPreview })),
);

const SpinnerCustomIconPreview = lazy(() =>
  import("./previews/spinner/SpinnerPreview").then((module) => ({ default: module.SpinnerCustomIconPreview })),
);

const SpinnerDefaultPreview = lazy(() =>
  import("./previews/spinner/SpinnerPreview").then((module) => ({ default: module.SpinnerDefaultPreview })),
);

const SpinnerScalesPreview = lazy(() =>
  import("./previews/spinner/SpinnerPreview").then((module) => ({ default: module.SpinnerScalesPreview })),
);

const SpinnerSizesPreview = lazy(() =>
  import("./previews/spinner/SpinnerPreview").then((module) => ({ default: module.SpinnerSizesPreview })),
);

const SpinnerVariantsPreview = lazy(() =>
  import("./previews/spinner/SpinnerPreview").then((module) => ({ default: module.SpinnerVariantsPreview })),
);

const SwitchDefaultPreview = lazy(() =>
  import("./previews/switch/SwitchPreview").then((module) => ({ default: module.SwitchDefaultPreview })),
);

const SwitchNotificationsPreview = lazy(() =>
  import("./previews/switch/SwitchPreview").then((module) => ({ default: module.SwitchNotificationsPreview })),
);

const SwitchVariantsPreview = lazy(() =>
  import("./previews/switch/SwitchPreview").then((module) => ({ default: module.SwitchVariantsPreview })),
);

const SwitchWorkspacePreview = lazy(() =>
  import("./previews/switch/SwitchPreview").then((module) => ({ default: module.SwitchWorkspacePreview })),
);

const TableDefaultPreview = lazy(() =>
  import("./previews/table/TablePreview").then((module) => ({ default: module.TableDefaultPreview })),
);

const TableInteractivePreview = lazy(() =>
  import("./previews/table/TablePreview").then((module) => ({ default: module.TableInteractivePreview })),
);

const TabsDefaultPreview = lazy(() =>
  import("./previews/tabs/TabsPreview").then((module) => ({ default: module.TabsDefaultPreview })),
);

const TabsManualPreview = lazy(() =>
  import("./previews/tabs/TabsPreview").then((module) => ({ default: module.TabsManualPreview })),
);

const TabsVerticalPreview = lazy(() =>
  import("./previews/tabs/TabsPreview").then((module) => ({ default: module.TabsVerticalPreview })),
);

const ThemeToggleDashboardPreview = lazy(() =>
  import("./previews/theme-toggle/ThemeTogglePreview").then((module) => ({ default: module.ThemeToggleDashboardPreview })),
);

const ThemeToggleDefaultPreview = lazy(() =>
  import("./previews/theme-toggle/ThemeTogglePreview").then((module) => ({ default: module.ThemeToggleDefaultPreview })),
);

const ThemeToggleSettingsPreview = lazy(() =>
  import("./previews/theme-toggle/ThemeTogglePreview").then((module) => ({ default: module.ThemeToggleSettingsPreview })),
);

const ThemeToggleVariantsPreview = lazy(() =>
  import("./previews/theme-toggle/ThemeTogglePreview").then((module) => ({ default: module.ThemeToggleVariantsPreview })),
);

const TimelineDefaultPreview = lazy(() =>
  import("./previews/timeline/TimelinePreview").then((module) => ({ default: module.TimelineDefaultPreview })),
);

const TimelineEducationPreview = lazy(() =>
  import("./previews/timeline/TimelinePreview").then((module) => ({ default: module.TimelineEducationPreview })),
);

const TimelineProductPreview = lazy(() =>
  import("./previews/timeline/TimelinePreview").then((module) => ({ default: module.TimelineProductPreview })),
);

const TimelineVariantsPreview = lazy(() =>
  import("./previews/timeline/TimelinePreview").then((module) => ({ default: module.TimelineVariantsPreview })),
);

const ToggleChipControlledPreview = lazy(() =>
  import("./previews/toggle-chip/ToggleChipPreview").then((module) => ({ default: module.ToggleChipControlledPreview })),
);

const ToggleChipDefaultPreview = lazy(() =>
  import("./previews/toggle-chip/ToggleChipPreview").then((module) => ({ default: module.ToggleChipDefaultPreview })),
);

const ToggleChipStatusPreview = lazy(() =>
  import("./previews/toggle-chip/ToggleChipPreview").then((module) => ({ default: module.ToggleChipStatusPreview })),
);

const ToggleChipVariantsPreview = lazy(() =>
  import("./previews/toggle-chip/ToggleChipPreview").then((module) => ({ default: module.ToggleChipVariantsPreview })),
);

const TooltipActionsPreview = lazy(() =>
  import("./previews/tooltip/ToolTipPreview").then((module) => ({ default: module.TooltipActionsPreview })),
);

const TooltipDefaultPreview = lazy(() =>
  import("./previews/tooltip/ToolTipPreview").then((module) => ({ default: module.TooltipDefaultPreview })),
);

const TooltipPositionsPreview = lazy(() =>
  import("./previews/tooltip/ToolTipPreview").then((module) => ({ default: module.TooltipPositionsPreview })),
);

const TooltipVariantsPreview = lazy(() =>
  import("./previews/tooltip/ToolTipPreview").then((module) => ({ default: module.TooltipVariantsPreview })),
);

const TreeViewDefaultPreview = lazy(() =>
  import("./previews/tree-view/TreeViewPreview").then((module) => ({ default: module.TreeViewDefaultPreview })),
);

const TreeViewDocumentationPreview = lazy(() =>
  import("./previews/tree-view/TreeViewPreview").then((module) => ({ default: module.TreeViewDocumentationPreview })),
);

const TreeViewProjectPreview = lazy(() =>
  import("./previews/tree-view/TreeViewPreview").then((module) => ({ default: module.TreeViewProjectPreview })),
);

const TreeViewVariantsPreview = lazy(() =>
  import("./previews/tree-view/TreeViewPreview").then((module) => ({ default: module.TreeViewVariantsPreview })),
);

const TextArticlePreview = lazy(() =>
  import("./previews/typography/TypographyPreview").then((module) => ({ default: module.TextArticlePreview })),
);

const TextDefaultPreview = lazy(() =>
  import("./previews/typography/TypographyPreview").then((module) => ({ default: module.TextDefaultPreview })),
);

const TextDocumentationPreview = lazy(() =>
  import("./previews/typography/TypographyPreview").then((module) => ({ default: module.TextDocumentationPreview })),
);

const TypographyVariantsPreview = lazy(() =>
  import("./previews/typography/TypographyPreview").then((module) => ({ default: module.TypographyVariantsPreview })),
);

const TextareaVariantsPreview = lazy(() =>
  import("./previews/text-area/TextAreaPreview").then((module) => ({ default: module.TextareaVariantsPreview })),
);

const ToastControlledPreview = lazy(() =>
  import("./previews/toast/ToastPreview").then((module) => ({ default: module.ToastControlledPreview })),
);

const OnThisPageDefaultPreview = lazy(() =>
  import("./previews/on-this-page/OnThisPagePreview").then((module) => ({ default: module.OnThisPageDefaultPreview })),
);

const ToastUncontrolledPreview = lazy(() =>
  import("./previews/toast/ToastPreview").then((module) => ({ default: module.ToastUncontrolledPreview })),
);

const BreadcrumbAsChildPreview = lazy(() =>
  import("./previews/breadcrumb/BreadcrumbsPreview").then((module) => ({ default: module.BreadcrumbAsChildPreview })),
);

const BreadcrumbCollapsedPreview = lazy(() =>
  import("./previews/breadcrumb/BreadcrumbsPreview").then((module) => ({ default: module.BreadcrumbCollapsedPreview })),
);

const BreadcrumbCompletePreview = lazy(() =>
  import("./previews/breadcrumb/BreadcrumbsPreview").then((module) => ({ default: module.BreadcrumbCompletePreview })),
);

const BreadcrumbDefaultPreview = lazy(() =>
  import("./previews/breadcrumb/BreadcrumbsPreview").then((module) => ({ default: module.BreadcrumbDefaultPreview })),
);

const FieldPreview = lazy(() =>
  import("./previews/field/FieldPreview").then((module) => ({ default: module.default })),
);

const TerminalCodeCustomPreview = lazy(() =>
  import("./previews/terminal-code/GetStartedPreview").then((module) => ({ default: module.TerminalCodeCustomPreview })),
);

const TerminalCodeDefaultPreview = lazy(() =>
  import("./previews/terminal-code/GetStartedPreview").then((module) => ({ default: module.TerminalCodeDefaultPreview })),
);

const UploadDefaultPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadDefaultPreview })),
);

const UploadProgressPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadProgressPreview })),
);

const UploadProcessingPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadProcessingPreview })),
);

const UploadErrorPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadErrorPreview })),
);

const UploadSuccessPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadSuccessPreview })),
);

const UploadAllStatesPreview = lazy(() =>
  import("./previews/upload/UploadPreview").then((module) => ({ default: module.UploadAllStatesPreview })),
);

export const previewMap: Record<string, PreviewComponent> = {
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

  // Key Reveal
  "key-reveal-toggle": KeyRevealTogglePreview,
  "glass-button-default": GlassButtonPreview,
  "wavy-navbar-default": WavyNavbarPreview,
  "terminal-play-default": TerminalPlayDefaultPreview,
  "action-button-default": ActionButtonDefaultPreview,
  "branched-menu-default": BranchedMenuDefaultPreview,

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
  "on-this-page-default": OnThisPageDefaultPreview,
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
  "slider-default": SliderPreview,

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
