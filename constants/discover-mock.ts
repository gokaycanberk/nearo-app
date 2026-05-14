export type DiscoverCategory = {
  id: string;
  label: string;
};

export type NearbyActivity = {
  id: string;
  title: string;
  area: string;
  timeLabel: string;
  tag: string;
};

export const DISCOVER_CATEGORIES: DiscoverCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food' },
  { id: 'night', label: 'Night' },
  { id: 'culture', label: 'Culture' },
  { id: 'outdoor', label: 'Outdoors' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'social', label: 'Social' },
];

export const DISCOVER_NEARBY: NearbyActivity[] = [
  {
    id: '1',
    title: 'Sunset jazz on the pier',
    area: 'Brooklyn Bridge Park',
    timeLabel: 'Tonight · 7:30',
    tag: 'Music',
  },
  {
    id: '2',
    title: 'Small plates crawl — West Village',
    area: 'West Village',
    timeLabel: 'Sat · 6:00',
    tag: 'Food',
  },
  {
    id: '3',
    title: 'Gallery openings walk',
    area: 'Chelsea',
    timeLabel: 'Sun · 2:00',
    tag: 'Art',
  },
  {
    id: '4',
    title: 'Morning laps + coffee',
    area: 'Central Park',
    timeLabel: 'Tomorrow · 8:00',
    tag: 'Wellness',
  },
];
