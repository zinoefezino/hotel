import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, ArrowDown01Icon, Sun03Icon, Menu01Icon, Restaurant01Icon, Yoga01Icon, Location01Icon, WhatsappIcon, FlashIcon, Wifi01Icon, CarParking01Icon, WashingMachineIcon, Airplane01Icon, Call02Icon, CheckmarkCircle02Icon, Cancel01Icon, Calendar03Icon } from "@hugeicons/core-free-icons";

const icons = { arrow: ArrowUpRight01Icon, down: ArrowDown01Icon, sun: Sun03Icon, menu: Menu01Icon, dining: Restaurant01Icon, wellness: Yoga01Icon, local: Location01Icon, whatsapp: WhatsappIcon, power: FlashIcon, wifi: Wifi01Icon, parking: CarParking01Icon, laundry: WashingMachineIcon, airport: Airplane01Icon, call: Call02Icon, check: CheckmarkCircle02Icon, cross: Cancel01Icon, calendar: Calendar03Icon };

export default function SiteIcon({ name = "arrow", size = 20, className = "" }: { name?: keyof typeof icons; size?: number; className?: string }) {
  return <HugeiconsIcon icon={icons[name]} size={size} strokeWidth={1.5} className={`shrink-0 ${className}`} aria-hidden="true" focusable="false" />;
}
