import OverviewSVG from "../../assets/icons/Overview.svg?react";

const AtomIcon = {
  Overview: ({ size = 20, color = "currentColor", ...props }) => (
    <OverviewSVG
      width={size}
      height={size}
      color={color}
      aria-hidden="true"
      {...props}
    />
  ),
};

export default AtomIcon;
