export type RegistryDependencyMetadata = {
  sourceFiles: readonly string[];
  components: readonly string[];
  providers: readonly string[];
  utilities: readonly (
    | "cn"
    | "motion"
    | "glassLight"
    | "glassMaterial"
    | "wavyMotion"
  )[];
  packages: readonly string[];
  peerDependencies: readonly string[];
};

export const utilitySourceFiles = {
  cn: ["src/lib/cn.ts"],
  glassLight: ["src/lib/glass-light.ts", "src/lib/GlassLight.module.css"],
  glassMaterial: [
    "src/lib/GlassEffects.module.css",
    "src/lib/glass-optics.tsx",
    "src/lib/glass-tempo.ts",
  ],
  wavyMotion: [
    "src/motion/wavy.ts",
    "src/motion/useWavyMotion.ts",
    "src/motion/WavyMergeGroup.tsx",
  ],
  motion: [
    "src/motion/index.ts",
    "src/motion/types.ts",
    "src/motion/useInView.ts",
    "src/motion/useMotionTrigger.ts",
    "src/motion/utils.ts",
  ],
} as const;

export const componentDependencies = {
  "action-button": {
    sourceFiles: [
      "src/components/ui/action-button/ActionButton.tsx",
      "src/components/ui/action-button/ActionSweep.ts",
      "src/components/ui/action-button/ActionButton.module.css",
      "src/components/ui/action-button/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["glassMaterial", "wavyMotion"],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  accordion: {
    sourceFiles: [
      "src/components/ui/accordion/Accordion.tsx",
      "src/components/ui/accordion/AccordionContent.tsx",
      "src/components/ui/accordion/AccordionItem.tsx",
      "src/components/ui/accordion/AccordionTrigger.tsx",
      "src/components/ui/accordion/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  alert: {
    sourceFiles: [
      "src/components/ui/alert/Alert.tsx",
      "src/components/ui/alert/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: ["lucide-react"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "aspect-ratio": {
    sourceFiles: [
      "src/components/ui/aspect-ratio/AspectRatio.tsx",
      "src/components/ui/aspect-ratio/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  avatar: {
    sourceFiles: [
      "src/components/ui/avatar/AvatarProfile.tsx",
      "src/components/ui/avatar/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  badge: {
    sourceFiles: [
      "src/components/ui/badge/Badge.tsx",
      "src/components/ui/badge/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  breadcrumb: {
    sourceFiles: [
      "src/components/ui/breadcrumb/Breadcrumb.tsx",
      "src/components/ui/breadcrumb/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: [
      "@radix-ui/react-slot",
      "clsx",
      "lucide-react",
      "tailwind-merge",
    ],
    peerDependencies: ["react", "tailwindcss"],
  },
  button: {
    sourceFiles: [
      "src/components/ui/button/Button.tsx",
      "src/components/ui/button/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn", "wavyMotion"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  calendar: {
    sourceFiles: [
      "src/components/ui/calendar/Calendar.tsx",
      "src/components/ui/calendar/index.ts",
    ],
    components: ["dropdown-menu"],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  card: {
    sourceFiles: [
      "src/components/ui/card/Card.tsx",
      "src/components/ui/card/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  carousel: {
    sourceFiles: [
      "src/components/ui/carousel/Carousel.tsx",
      "src/components/ui/carousel/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  chart: {
    sourceFiles: [
      "src/components/ui/chart/Chart.tsx",
      "src/components/ui/chart/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  checkbox: {
    sourceFiles: [
      "src/components/ui/checkbox/CheckBox.tsx",
      "src/components/ui/checkbox/Checkbox.module.css",
      "src/components/ui/checkbox/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "circular-text": {
    sourceFiles: [
      "src/components/text/circular-text/CircularText.module.css",
      "src/components/text/circular-text/CircularText.tsx",
      "src/components/text/circular-text/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn", "motion"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  collapsible: {
    sourceFiles: [
      "src/components/ui/collapsible/Collapsible.tsx",
      "src/components/ui/collapsible/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "command-menu": {
    sourceFiles: [
      "src/components/ui/command-menu/CommandMenu.tsx",
      "src/components/ui/command-menu/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "context-menu": {
    sourceFiles: [
      "src/components/ui/context-menu/ContextMenu.tsx",
      "src/components/ui/context-menu/ContextMenuContent.tsx",
      "src/components/ui/context-menu/ContextMenuItem.tsx",
      "src/components/ui/context-menu/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "count-up": {
    sourceFiles: [
      "src/components/text/count-up/CountUp.tsx",
      "src/components/text/count-up/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn", "motion"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  counter: {
    sourceFiles: [
      "src/components/animate/counter/Counter.module.css",
      "src/components/animate/counter/Counter.tsx",
      "src/components/animate/counter/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn", "motion"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "date-picker": {
    sourceFiles: [
      "src/components/ui/date-picker/DatePicker.tsx",
      "src/components/ui/date-picker/index.ts",
    ],
    components: ["calendar"],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  dialog: {
    sourceFiles: [
      "src/components/ui/dialog/Dialog.tsx",
      "src/components/ui/dialog/Modal.tsx",
      "src/components/ui/dialog/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: [
      "@radix-ui/react-slot",
      "clsx",
      "lucide-react",
      "tailwind-merge",
    ],
    peerDependencies: ["react", "tailwindcss"],
  },
  drawer: {
    sourceFiles: [
      "src/components/ui/drawer/Drawer.tsx",
      "src/components/ui/drawer/DrawerContent.tsx",
      "src/components/ui/drawer/DrawerContext.tsx",
      "src/components/ui/drawer/DrawerTrigger.tsx",
      "src/components/ui/drawer/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "dropdown-menu": {
    sourceFiles: [
      "src/components/ui/dropdown-menu/DropDownMenu.tsx",
      "src/components/ui/dropdown-menu/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  field: {
    sourceFiles: [
      "src/components/ui/field/Field.tsx",
      "src/components/ui/field/FieldContent.tsx",
      "src/components/ui/field/FieldDescription.tsx",
      "src/components/ui/field/FieldError.tsx",
      "src/components/ui/field/FieldTitle.tsx",
      "src/components/ui/field/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "field-label": {
    sourceFiles: [
      "src/components/ui/field-label/Fieldlabel.tsx",
      "src/components/ui/field-label/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  footer: {
    sourceFiles: [
      "src/components/blocks/footer/Footer.tsx",
      "src/components/blocks/footer/index.ts",
    ],
    components: ["accordion"],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "input-group": {
    sourceFiles: [
      "src/components/ui/input-group/Inputgroup.tsx",
      "src/components/ui/input-group/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "input-number": {
    sourceFiles: [
      "src/components/ui/input-number/InputNumber.tsx",
      "src/components/ui/input-number/InputNumberControls.tsx",
      "src/components/ui/input-number/InputNumberVariants.tsx",
      "src/components/ui/input-number/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "input-label": {
    sourceFiles: [
      "src/components/ui/input-label/InputLabel.tsx",
      "src/components/ui/input-label/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "input-otp": {
    sourceFiles: [
      "src/components/ui/input-otp/InputOTP.tsx",
      "src/components/ui/input-otp/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  marquee: {
    sourceFiles: [
      "src/components/ui/marquee/Marquee.tsx",
      "src/components/ui/marquee/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "wavy-navbar": {
    sourceFiles: [
      "src/components/ui/wavy-navbar/WavyNavbar.tsx",
      "src/components/ui/wavy-navbar/WavyNavbar.module.css",
      "src/components/ui/wavy-navbar/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["wavyMotion"],
    packages: [],
    peerDependencies: ["react"],
  },
  "branched-menu": {
    sourceFiles: [
      "src/components/ui/branched-menu/BranchedMenu.tsx",
      "src/components/ui/branched-menu/BranchedMenu.module.css",
      "src/components/ui/branched-menu/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react"],
  },
  "on-this-page": {
    sourceFiles: [
      "src/components/ui/on-this-page/OnThisPage.tsx",
      "src/components/ui/on-this-page/OnThisPage.module.css",
      "src/components/ui/on-this-page/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react"],
  },
  "navigation-menu": {
    sourceFiles: [
      "src/components/ui/navigation-menu/NavigationMenu.tsx",
      "src/components/ui/navigation-menu/NavigationMenuData.ts",
      "src/components/ui/navigation-menu/index.ts",
    ],
    components: ["button"],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  pagination: {
    sourceFiles: [
      "src/components/ui/pagination/Pagination.tsx",
      "src/components/ui/pagination/PaginationButton.tsx",
      "src/components/ui/pagination/PaginationNext.tsx",
      "src/components/ui/pagination/PaginationPrevious.tsx",
      "src/components/ui/pagination/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  password: {
    sourceFiles: [
      "src/components/ui/password/Password.tsx",
      "src/components/ui/password/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: ["lucide-react"],
    peerDependencies: ["react", "tailwindcss"],
  },
  progress: {
    sourceFiles: [
      "src/components/ui/progress/Progress.tsx",
      "src/components/ui/progress/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "range-slider": {
    sourceFiles: [
      "src/components/ui/range-slider/RangeSlider.tsx",
      "src/components/ui/range-slider/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  rating: {
    sourceFiles: [
      "src/components/ui/rating/RatingFull.tsx",
      "src/components/ui/rating/RatingHalf.tsx",
      "src/components/ui/rating/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  resizable: {
    sourceFiles: [
      "src/components/ui/resizable/Resizable.tsx",
      "src/components/ui/resizable/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "rotating-text": {
    sourceFiles: [
      "src/components/text/rotating-text/RotatingText.module.css",
      "src/components/text/rotating-text/RotatingText.tsx",
      "src/components/text/rotating-text/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn", "motion"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "scroll-area": {
    sourceFiles: [
      "src/components/ui/scroll-area/ScrollArea.tsx",
      "src/components/ui/scroll-area/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "search-command": {
    sourceFiles: [
      "src/components/ui/search-command/SearchCommand.tsx",
      "src/components/ui/search-command/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  select: {
    sourceFiles: [
      "src/components/ui/select/Select.tsx",
      "src/components/ui/select/SelectGroup.tsx",
      "src/components/ui/select/SelectItems.tsx",
      "src/components/ui/select/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  separator: {
    sourceFiles: [
      "src/components/ui/separator/Separator.tsx",
      "src/components/ui/separator/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  sheet: {
    sourceFiles: [
      "src/components/ui/sheet/sheet.tsx",
      "src/components/ui/sheet/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  sidebar: {
    sourceFiles: [
      "src/components/ui/sidebar/Sidebar.tsx",
      "src/components/ui/sidebar/index.ts",
    ],
    components: [],
    providers: ["sidebar-provider"],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "sidebar-provider": {
    sourceFiles: [
      "src/components/providers/sidebar/SidebarProvider.tsx",
      "src/components/providers/sidebar/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  slider: {
    sourceFiles: [
      "src/components/ui/slider/Slider.tsx",
      "src/components/ui/slider/Slider.module.css",
      "src/components/ui/slider/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react"],
  },
  skeleton: {
    sourceFiles: [
      "src/components/ui/skeleton/skeleton.tsx",
      "src/components/ui/skeleton/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  spinner: {
    sourceFiles: [
      "src/components/ui/spinner/Spinner.tsx",
      "src/components/ui/spinner/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "key-reveal": {
    sourceFiles: [
      "src/components/ui/key-reveal/KeyReveal.tsx",
      "src/components/ui/key-reveal/KeyReveal.module.css",
      "src/components/ui/key-reveal/index.ts",
    ],
    components: ["split-text", "tooltip"],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react"],
  },
  "split-text": {
    sourceFiles: [
      "src/components/text/split-text/SplitText.module.css",
      "src/components/text/split-text/SplitText.tsx",
      "src/components/text/split-text/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["motion"],
    packages: [],
    peerDependencies: ["react"],
  },
  switch: {
    sourceFiles: [
      "src/components/ui/switch/Switch.tsx",
      "src/components/ui/switch/Switch.module.css",
      "src/components/ui/switch/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  table: {
    sourceFiles: [
      "src/components/ui/table/Table.tsx",
      "src/components/ui/table/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  tabs: {
    sourceFiles: [
      "src/components/ui/tabs/Tabs.tsx",
      "src/components/ui/tabs/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "glass-button": {
    sourceFiles: [
      "src/components/blocks/glass-button/GlassButton.tsx",
      "src/components/blocks/glass-button/GlassButton.module.css",
      "src/components/blocks/glass-button/GlassLens.tsx",
      "src/components/blocks/glass-button/GlassDemo.tsx",
      "src/components/blocks/glass-button/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["glassMaterial", "wavyMotion"],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "terminal-play": {
    sourceFiles: [
      "src/components/blocks/terminal-play/TerminalPlay.tsx",
      "src/components/blocks/terminal-play/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "terminal-code": {
    sourceFiles: [
      "src/components/blocks/terminal-code/TerminalCode.tsx",
      "src/components/blocks/terminal-code/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "text-area": {
    sourceFiles: [
      "src/components/ui/text-area/Textarea.tsx",
      "src/components/ui/text-area/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "theme-provider": {
    sourceFiles: [
      "src/components/providers/theme/ThemeProvider.tsx",
      "src/components/providers/theme/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  "theme-toggle": {
    sourceFiles: [
      "src/components/ui/theme-toggle/ThemeToggle.tsx",
      "src/components/ui/theme-toggle/index.ts",
    ],
    components: [],
    providers: ["theme-provider"],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  timeline: {
    sourceFiles: [
      "src/components/ui/timeline/Timeline.tsx",
      "src/components/ui/timeline/TimelineItem.tsx",
      "src/components/ui/timeline/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  toast: {
    sourceFiles: [
      "src/components/ui/toast/Toast.tsx",
      "src/components/ui/toast/ToastVisibility.tsx",
      "src/components/ui/toast/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "toggle-chip": {
    sourceFiles: [
      "src/components/ui/toggle-chip/ToggleChip.tsx",
      "src/components/ui/toggle-chip/index.ts",
    ],
    components: [],
    providers: [],
    utilities: [],
    packages: [],
    peerDependencies: ["react", "tailwindcss"],
  },
  tooltip: {
    sourceFiles: [
      "src/components/ui/tooltip/tooltip.tsx",
      "src/components/ui/tooltip/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  "tree-view": {
    sourceFiles: [
      "src/components/ui/tree-view/TreeView.tsx",
      "src/components/ui/tree-view/index.ts",
    ],
    components: ["accordion"],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  typography: {
    sourceFiles: [
      "src/components/ui/typography/Typography.tsx",
      "src/components/ui/typography/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
  upload: {
    sourceFiles: [
      "src/components/ui/upload/Upload.tsx",
      "src/components/ui/upload/index.ts",
    ],
    components: [],
    providers: [],
    utilities: ["cn"],
    packages: ["clsx", "lucide-react", "tailwind-merge"],
    peerDependencies: ["react", "tailwindcss"],
  },
} as const satisfies Record<string, RegistryDependencyMetadata>;

export type RegistryComponentName = keyof typeof componentDependencies;

export type ComponentInstallationPlan = {
  components: RegistryComponentName[];
  sourceFiles: string[];
  utilitySourceFiles: string[];
  packages: string[];
  peerDependencies: string[];
};

export function getComponentDependencies(
  name: RegistryComponentName
): RegistryDependencyMetadata {
  return componentDependencies[name];
}

export function resolveComponentDependencies(
  name: RegistryComponentName
): RegistryComponentName[] {
  const resolved: RegistryComponentName[] = [];
  const visited = new Set<RegistryComponentName>();

  function visit(current: RegistryComponentName) {
    if (visited.has(current)) return;
    visited.add(current);

    const metadata = componentDependencies[current];
    for (const dependency of [...metadata.components, ...metadata.providers]) {
      if (dependency in componentDependencies) {
        visit(dependency as RegistryComponentName);
      }
    }

    resolved.push(current);
  }

  visit(name);
  return resolved;
}

export function createComponentInstallationPlan(
  name: RegistryComponentName
): ComponentInstallationPlan {
  const components = resolveComponentDependencies(name);
  const sourceFiles = new Set<string>();
  const utilities = new Set<keyof typeof utilitySourceFiles>();
  const packages = new Set<string>();
  const peerDependencies = new Set<string>();

  for (const component of components) {
    const metadata = componentDependencies[component];

    metadata.sourceFiles.forEach((file) => sourceFiles.add(file));
    metadata.utilities.forEach((utility) => utilities.add(utility));
    metadata.packages.forEach((dependency) => packages.add(dependency));
    metadata.peerDependencies.forEach((dependency) =>
      peerDependencies.add(dependency)
    );
  }

  return {
    components,
    sourceFiles: [...sourceFiles],
    utilitySourceFiles: [...utilities].flatMap(
      (utility) => utilitySourceFiles[utility]
    ),
    packages: [...packages].sort(),
    peerDependencies: [...peerDependencies].sort(),
  };
}
