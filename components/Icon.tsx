import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon, Behance01Icon, Cancel01Icon, Copy01Icon, Download04Icon, DribbbleIcon,
  Facebook01Icon, GithubIcon, InstagramIcon, LinkSquare02Icon, Linkedin01Icon, Mail01Icon,
  Menu02Icon, Mortarboard01Icon, NewTwitterIcon, SentIcon, YoutubeIcon,
} from "@hugeicons/core-free-icons";

const icons = {
  arrow: ArrowUpRight01Icon, close: Cancel01Icon, copy: Copy01Icon, download: Download04Icon,
  external: LinkSquare02Icon, mail: Mail01Icon, menu: Menu02Icon, send: SentIcon,
  dribbble: DribbbleIcon, behance: Behance01Icon, github: GithubIcon, facebook: Facebook01Icon,
  x: NewTwitterIcon, linkedin: Linkedin01Icon, instagram: InstagramIcon, youtube: YoutubeIcon,
  scholar: Mortarboard01Icon,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return <HugeiconsIcon icon={icons[name]} className="icon" strokeWidth={1.5} aria-hidden="true" />;
}
