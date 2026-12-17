export const authContants = {
  PASSWORD_REGEX_PATTERN:
    /^(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*()+!={}~`_\[\]'\\/:;,.<>?"|\-||]).{8,}$/,
};

export const pagination = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 15,
};

export enum ROLE {
  ADMIN = 'Admin',
  USER = 'User',
}

export enum TreasureScope {
  ALL = 'all',
  MINE = 'mine',
  AVAILABLE = 'available',
  /** Every collected treasure in the app, from all users. */
  COLLECTED = 'collected',
}

/** Upper bound for a poster's estimated item value (USD) used in totals. */
export const MAX_TREASURE_ESTIMATED_VALUE = 10000;
