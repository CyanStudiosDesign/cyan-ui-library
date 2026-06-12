import type { ComponentType } from "react";
import { AlertDefaultPreview } from "./alert/AlertDefaultPreview";
import {
  AccordionCollapsedPreview,
  AccordionDefaultPreview,
  AccordionDisabledPreview,
  AccordionMultiplePreview,
} from "./accordion/AccordionPreviews";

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

export const previewMap: Record<string, ComponentType> = {
  "alert-default": AlertDefaultPreview,
  "accordion-default": AccordionDefaultPreview,
  "accordion-multiple": AccordionMultiplePreview,
  "accordion-collapsed": AccordionCollapsedPreview,
  "accordion-disabled": AccordionDisabledPreview,

  "aspect-ratio-square": AspectRatioSquarePreview,
  "aspect-ratio-video": AspectRatioVideoPreview,
  "aspect-ratio-default": AspectRatioLandscapePreview,
  "aspect-ratio-classic": AspectRatioStandardPreview,

//Pagination
"pagination-basic" : PaginationDefaultPreview,

//Password
"password-basic": PasswordDefaultPreview,

//Provider
"sidebar-provider-basic": SidebarProviderDefaultPreview,

//Rating
"rating-interactive": RatingInteractivePreview,
"rating-static":RatingReadOnlyPreview,

//Resizable
"resizable-horizontal":ResizableHorizontalPreview,
"resizable-vertical":ResizableVerticalPreview,
"resizable-nested": ResizableNestedPreview,

//ScrollArea
"scroll-area-basic":ScrollAreaDefaultPreview,

//Select
"select-grouped":SelectDefaultPreview,

//Separator
"separator-variants":SeparatorDefaultPreview,

//Sheet
"sheet-basic":SheetDefaultPreview,

//Sidebar
"sidebar-interactive":SidebarDefaultPreview,

//Skeleton
"skeleton-card":SkeletonDefaultPreview,

//Spinner
"spinner-basic":SpinnerDefaultPreview,
"spinner-custom-icon":SpinnerCustomIconPreview,

// Switch
"switch-basic":SwitchDefaultPreview,

//Theme Toggle
"theme-toggle-basic":ThemeToggleDefaultPreview,

//Timeline
"timeline-basic":TimelineDefaultPreview,

//Toggle Chip
"chip-uncontrolled":ToggleChipDefaultPreview,
"chip-controlled":ToggleChipControlledPreview,

//ToolTip
"tooltip-basic":TooltipDefaultPreview,
"tooltip-toolbar":TooltipPositionsPreview,

//TreeView
"tree-view-basic":TreeViewDefaultPreview,

//Typography
"typography-basic":TextDefaultPreview,
};