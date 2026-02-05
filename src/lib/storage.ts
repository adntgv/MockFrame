const MOCKUP_COUNT_KEY = 'mockframe_count';
const MOCKUP_DATE_KEY = 'mockframe_date';

export const FREE_DAILY_MOCKUPS = 3;

export function getMockupCount(): { count: number; date: string } {
  if (typeof window === 'undefined') return { count: 0, date: '' };
  const today = new Date().toISOString().split('T')[0];
  const savedDate = localStorage.getItem(MOCKUP_DATE_KEY) || '';
  const savedCount = parseInt(localStorage.getItem(MOCKUP_COUNT_KEY) || '0', 10);

  if (savedDate !== today) {
    localStorage.setItem(MOCKUP_DATE_KEY, today);
    localStorage.setItem(MOCKUP_COUNT_KEY, '0');
    return { count: 0, date: today };
  }
  return { count: savedCount, date: today };
}

export function incrementMockupCount(): number {
  const { count } = getMockupCount();
  const newCount = count + 1;
  const today = new Date().toISOString().split('T')[0];
  localStorage.setItem(MOCKUP_DATE_KEY, today);
  localStorage.setItem(MOCKUP_COUNT_KEY, newCount.toString());
  return newCount;
}

export function canMakeMockup(): boolean {
  const { count } = getMockupCount();
  return count < FREE_DAILY_MOCKUPS;
}
