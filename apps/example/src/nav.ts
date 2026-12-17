import type { ComponentType } from "react";
import {
  CodeIcon,
  MessageSquareIcon,
  PanelRightIcon,
  SettingsIcon,
  WorkflowIcon,
} from "lucide-react";

import { ChatPage } from "./pages/blocks/chat";
import { CodePage } from "./pages/blocks/code";
import { FlowsPage } from "./pages/blocks/flows";
import { SettingsPage } from "./pages/blocks/settings";
import { TracePage as TraceBlockPage } from "./pages/blocks/trace";
import { AlertPage } from "./pages/components/alert";
import { AttachmentPage } from "./pages/components/attachment";
import { BadgePage } from "./pages/components/badge";
import { BubblePage } from "./pages/components/bubble";
import { ButtonPage } from "./pages/components/button";
import { CalendarPage } from "./pages/components/calendar";
import { CheckboxPage } from "./pages/components/checkbox";
import { CodeBlockPage } from "./pages/components/code-block";
import { CollapsiblePage } from "./pages/components/collapsible";
import { CommandPage } from "./pages/components/command";
import { DialogPage } from "./pages/components/dialog";
import { DropdownMenuPage } from "./pages/components/dropdown-menu";
import { EmptyPage } from "./pages/components/empty";
import { FieldPage } from "./pages/components/field";
import { HoverCardPage } from "./pages/components/hover-card";
import { InputGroupPage } from "./pages/components/input-group";
import { InputPage } from "./pages/components/input";
import { ItemPage } from "./pages/components/item";
import { KbdPage } from "./pages/components/kbd";
import { LabelPage } from "./pages/components/label";
import { MarkerPage } from "./pages/components/marker";
import { MessagePage } from "./pages/components/message";
import { MessageScrollerPage } from "./pages/components/message-scroller";
import { PopoverPage } from "./pages/components/popover";
import { RadioGroupPage } from "./pages/components/radio-group";
import { ScrollAreaPage } from "./pages/components/scroll-area";
import { SelectPage } from "./pages/components/select";
import { SeparatorPage } from "./pages/components/separator";
import { SheetPage } from "./pages/components/sheet";
import { SidebarPage } from "./pages/components/sidebar";
import { SkeletonPage } from "./pages/components/skeleton";
import { SliderPage } from "./pages/components/slider";
import { SonnerPage } from "./pages/components/sonner";
import { SpinnerPage } from "./pages/components/spinner";
import { SwitchPage } from "./pages/components/switch";
import { TabsPage } from "./pages/components/tabs";
import { TextareaPage } from "./pages/components/textarea";
import { TogglePage } from "./pages/components/toggle";
import { ToggleGroupPage } from "./pages/components/toggle-group";
import { TooltipPage } from "./pages/components/tooltip";
import { TracePage } from "./pages/components/trace";
import { UiLabelsPage } from "./pages/components/ui-labels";

export type NavPage = {
  id: string;
  title: string;
  Component: ComponentType;
};

export type BlockPage = NavPage & {
  description: string;
  icon: ComponentType<{ className?: string }>;
};

/** One page per component of the package, in alphabetical order. */
export const componentPages: NavPage[] = [
  { id: "alert", title: "Alert", Component: AlertPage },
  { id: "attachment", title: "Attachment", Component: AttachmentPage },
  { id: "badge", title: "Badge", Component: BadgePage },
  { id: "bubble", title: "Bubble", Component: BubblePage },
  { id: "button", title: "Button", Component: ButtonPage },
  { id: "calendar", title: "Calendar", Component: CalendarPage },
  { id: "checkbox", title: "Checkbox", Component: CheckboxPage },
  { id: "code-block", title: "Code block", Component: CodeBlockPage },
  { id: "collapsible", title: "Collapsible", Component: CollapsiblePage },
  { id: "command", title: "Command", Component: CommandPage },
  { id: "dialog", title: "Dialog", Component: DialogPage },
  { id: "dropdown-menu", title: "Dropdown menu", Component: DropdownMenuPage },
  { id: "empty", title: "Empty", Component: EmptyPage },
  { id: "field", title: "Field", Component: FieldPage },
  { id: "hover-card", title: "Hover card", Component: HoverCardPage },
  { id: "input", title: "Input", Component: InputPage },
  { id: "input-group", title: "Input group", Component: InputGroupPage },
  { id: "item", title: "Item", Component: ItemPage },
  { id: "kbd", title: "Kbd", Component: KbdPage },
  { id: "label", title: "Label", Component: LabelPage },
  { id: "marker", title: "Marker", Component: MarkerPage },
  { id: "message", title: "Message", Component: MessagePage },
  { id: "message-scroller", title: "Message scroller", Component: MessageScrollerPage },
  { id: "popover", title: "Popover", Component: PopoverPage },
  { id: "radio-group", title: "Radio group", Component: RadioGroupPage },
  { id: "scroll-area", title: "Scroll area", Component: ScrollAreaPage },
  { id: "select", title: "Select", Component: SelectPage },
  { id: "separator", title: "Separator", Component: SeparatorPage },
  { id: "sheet", title: "Sheet", Component: SheetPage },
  { id: "sidebar", title: "Sidebar", Component: SidebarPage },
  { id: "skeleton", title: "Skeleton", Component: SkeletonPage },
  { id: "slider", title: "Slider", Component: SliderPage },
  { id: "sonner", title: "Sonner", Component: SonnerPage },
  { id: "spinner", title: "Spinner", Component: SpinnerPage },
  { id: "switch", title: "Switch", Component: SwitchPage },
  { id: "tabs", title: "Tabs", Component: TabsPage },
  { id: "textarea", title: "Textarea", Component: TextareaPage },
  { id: "toggle", title: "Toggle", Component: TogglePage },
  { id: "toggle-group", title: "Toggle group", Component: ToggleGroupPage },
  { id: "tooltip", title: "Tooltip", Component: TooltipPage },
  { id: "trace", title: "Trace", Component: TracePage },
  { id: "ui-labels", title: "Ui labels", Component: UiLabelsPage },
];

/** Larger compositions that put several components together with fake data. */
export const blockPages: BlockPage[] = [
  {
    id: "block-chat",
    title: "Chat conversation",
    description: "Message, bubble, attachment, marker, message scroller and spinner.",
    icon: MessageSquareIcon,
    Component: ChatPage,
  },
  {
    id: "block-trace",
    title: "Agent run log",
    description: "Trace lines and collapsible details for each step of a run.",
    icon: WorkflowIcon,
    Component: TraceBlockPage,
  },
  {
    id: "block-code",
    title: "Code with copy",
    description: "Code blocks in tabs, each with a copy button.",
    icon: CodeIcon,
    Component: CodePage,
  },
  {
    id: "block-settings",
    title: "Settings form",
    description: "Field, input group, select, switch, slider and tabs.",
    icon: SettingsIcon,
    Component: SettingsPage,
  },
  {
    id: "block-flows",
    title: "Dialog and sheet flow",
    description: "A confirm dialog and a sheet form that change one list.",
    icon: PanelRightIcon,
    Component: FlowsPage,
  },
];
