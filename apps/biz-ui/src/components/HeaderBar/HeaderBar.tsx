import clsx from 'clsx';

import { BUTTON_ICON_POSITIONS } from '@/components/Button/shared/constants';
import {
  HEADER_BAR_BACK_ICON_KEY,
  HEADER_BAR_BACK_LABEL,
  HEADER_BAR_BASE_STYLE,
  HEADER_BAR_BOTTOM_SHEET_STYLE,
  HEADER_BAR_CLOSE_ICON_KEY,
  HEADER_BAR_CLOSE_LABEL,
  HEADER_BAR_DEFAULT_TITLE_ELEMENT,
  HEADER_BAR_NAVIGATION_ROW_LAYOUT_STYLE,
  HEADER_BAR_NAVIGATION_SLOT_STYLES,
  HEADER_BAR_NAVIGATION_TITLE_STYLE,
  HEADER_BAR_ROW_LAYOUT_STYLE,
  HEADER_BAR_ROW_STYLE,
  HEADER_BAR_THEME_STYLES,
  HEADER_BAR_THEMED_TITLE_STYLE,
  HEADER_BAR_THEMES,
  HEADER_BAR_TYPES,
} from '@/components/HeaderBar/constants';
import HeaderBarHomeTitle from '@/components/HeaderBar/HeaderBarHomeTitle';
import HeaderBarNavigationButton from '@/components/HeaderBar/HeaderBarNavigationButton';
import HeaderBarNotificationLink from '@/components/HeaderBar/HeaderBarNotificationLink';
import HeaderBarProgress from '@/components/HeaderBar/HeaderBarProgress';
import { HeaderBarProps } from '@/components/HeaderBar/types';
import { Typography } from '@/components/Typography';
import { TYPOGRAPHY_VARIANTS } from '@/variants';

const HeaderBar = ({
  title,
  titleAs = HEADER_BAR_DEFAULT_TITLE_ELEMENT,
  type = HEADER_BAR_TYPES.HOME,
  theme = HEADER_BAR_THEMES.LIGHT,
  isTitleExpanded,
  isTitleLoading = false,
  hasUnreadNotification = false,
  notificationHref,
  progressOption,
  className,
  onTitleClick,
  onBack,
  onClose,
}: HeaderBarProps) => {
  const { CONTAINER, TITLE } = HEADER_BAR_THEME_STYLES[theme];
  const isHome = type === HEADER_BAR_TYPES.HOME;
  const isNavigation = type === HEADER_BAR_TYPES.NAVIGATION;
  const isBottomSheet = type === HEADER_BAR_TYPES.BOTTOM_SHEET;
  const closeButton = !isHome && !!onClose && (
    <HeaderBarNavigationButton
      iconKey={HEADER_BAR_CLOSE_ICON_KEY}
      iconPosition={BUTTON_ICON_POSITIONS.RIGHT}
      label={HEADER_BAR_CLOSE_LABEL}
      onClick={onClose}
    />
  );

  return (
    <header
      className={clsx(
        className,
        HEADER_BAR_BASE_STYLE,
        CONTAINER,
        isBottomSheet && HEADER_BAR_BOTTOM_SHEET_STYLE,
      )}
    >
      <div
        className={clsx(
          HEADER_BAR_ROW_STYLE,
          isNavigation
            ? HEADER_BAR_NAVIGATION_ROW_LAYOUT_STYLE
            : HEADER_BAR_ROW_LAYOUT_STYLE,
        )}
      >
        {isNavigation && (
          <div
            className={
              HEADER_BAR_NAVIGATION_SLOT_STYLES[BUTTON_ICON_POSITIONS.LEFT]
            }
          >
            {!!onBack && (
              <HeaderBarNavigationButton
                iconKey={HEADER_BAR_BACK_ICON_KEY}
                iconPosition={BUTTON_ICON_POSITIONS.LEFT}
                label={HEADER_BAR_BACK_LABEL}
                onClick={onBack}
              />
            )}
          </div>
        )}
        {isHome ? (
          <HeaderBarHomeTitle
            isTitleExpanded={isTitleExpanded}
            isTitleLoading={isTitleLoading}
            theme={theme}
            title={title}
            titleAs={titleAs}
            onTitleClick={onTitleClick}
          />
        ) : (
          <Typography
            className={clsx(
              HEADER_BAR_THEMED_TITLE_STYLE,
              isNavigation && HEADER_BAR_NAVIGATION_TITLE_STYLE,
            )}
            as={titleAs}
            color={TITLE}
            variant={TYPOGRAPHY_VARIANTS.BODY_BOLD}
          >
            {title}
          </Typography>
        )}
        {isHome && !!notificationHref && (
          <HeaderBarNotificationLink
            hasUnreadNotification={hasUnreadNotification}
            href={notificationHref}
            theme={theme}
          />
        )}
        {isNavigation ? (
          <div
            className={
              HEADER_BAR_NAVIGATION_SLOT_STYLES[BUTTON_ICON_POSITIONS.RIGHT]
            }
          >
            {closeButton}
          </div>
        ) : (
          closeButton
        )}
        {isNavigation && !!progressOption && (
          <HeaderBarProgress {...progressOption} />
        )}
      </div>
    </header>
  );
};

export default HeaderBar;
