import {
  FiWifi, FiTv, FiPhone, FiShield, FiHeadphones, FiZap,
  FiSliders, FiTag, FiBarChart2, FiMapPin, FiMail, FiClock,
  FiCheck, FiArrowRight, FiArrowUpRight, FiMenu, FiX,
  FiDownload, FiUpload, FiActivity, FiChevronDown, FiStar,
  FiServer, FiHome, FiBriefcase, FiGlobe, FiPlay,
} from "react-icons/fi";
import type { IconType } from "react-icons";

const map: Record<string, IconType> = {
  wifi: FiWifi,
  tv: FiTv,
  phone: FiPhone,
  shield: FiShield,
  headset: FiHeadphones,
  bolt: FiZap,
  sliders: FiSliders,
  tag: FiTag,
  compare: FiBarChart2,
  pin: FiMapPin,
  mail: FiMail,
  clock: FiClock,
  check: FiCheck,
  arrow: FiArrowRight,
  arrowUp: FiArrowUpRight,
  menu: FiMenu,
  close: FiX,
  download: FiDownload,
  upload: FiUpload,
  activity: FiActivity,
  chevron: FiChevronDown,
  star: FiStar,
  server: FiServer,
  home: FiHome,
  business: FiBriefcase,
  globe: FiGlobe,
  play: FiPlay,
};

export function Icon({
  name,
  className,
  size,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Cmp = map[name] ?? FiCheck;
  return <Cmp className={className} size={size} aria-hidden />;
}
