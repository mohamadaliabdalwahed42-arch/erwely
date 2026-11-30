const VIEWS_COUNTS_KEY = "erwely_views_counts_v1";

function getLocalViewsMap() {
  return getStoredMap(VIEWS_COUNTS_KEY);
}

function saveLocalViewsMap(mapObj) {
  saveStoredMap(VIEWS_COUNTS_KEY, mapObj);
}

function getStoryViewCount(storyKey) {
  const countsMap = getLocalViewsMap();
  return Number(countsMap[storyKey]) || 0;
}

async function syncStoryView(storyKey) {
  const countsMap = getLocalViewsMap();
  const currentCount = Number(countsMap[storyKey]) || 0;
  const nextCount = currentCount + 1;

  // تحديث فوري محلياً
  countsMap[storyKey] = nextCount;
  saveLocalViewsMap(countsMap);

  // إرسال الزيادة لـ Apps Script ليسمع عند باقي الأجهزة (يتطلب دعم action="view" في سكربت جوجل)
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify({
        action: "increment_view",
        storyKey
      })
    });
  } catch (e) {}

  return nextCount;
}