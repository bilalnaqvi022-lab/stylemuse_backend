const ClosetItem = require('../models/ClosetItem');
const CalendarEntry = require('../models/CalendarEntry');
const SavedOutfit = require('../models/SavedOutfit');

// @GET /api/stats
exports.getStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Parallel queries
    const [items, calendarEntries, savedOutfits] = await Promise.all([
      ClosetItem.find({ user: userId }),
      CalendarEntry.find({ user: userId }),
      SavedOutfit.countDocuments({ user: userId }),
    ]);

    // Category breakdown
    const categoryBreakdown = {};
    items.forEach(item => {
      categoryBreakdown[item.category] = (categoryBreakdown[item.category] || 0) + 1;
    });

    // Sort by count
    const sortedCategories = Object.entries(categoryBreakdown)
      .sort((a, b) => b[1] - a[1])
      .map(([category, count]) => ({
        category,
        count,
        percentage: items.length > 0 ? ((count / items.length) * 100).toFixed(1) : 0,
      }));

    // Most worn (top 5 by wearCount)
    const mostWorn = [...items]
      .filter(i => i.wearCount > 0)
      .sort((a, b) => b.wearCount - a.wearCount)
      .slice(0, 5)
      .map(i => ({
        _id: i._id,
        name: i.name,
        category: i.category,
        brand: i.brand,
        wearCount: i.wearCount,
        costPerWear: i.costPerWear,
        lastWorn: i.lastWorn,
      }));

    // Least worn (items with 0 wears, oldest first)
    const leastWorn = [...items]
      .filter(i => i.wearCount === 0)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .slice(0, 5)
      .map(i => ({
        _id: i._id,
        name: i.name,
        category: i.category,
        brand: i.brand,
        wearCount: 0,
        addedDate: i.createdAt,
      }));

    // Cost per wear stats
    const itemsWithCost = items.filter(i => i.costPrice && i.wearCount > 0);
    const costStats = itemsWithCost.length > 0
      ? {
          best: Math.min(...itemsWithCost.map(i => i.costPrice / i.wearCount)).toFixed(2),
          average: (itemsWithCost.reduce((sum, i) => sum + i.costPrice / i.wearCount, 0) / itemsWithCost.length).toFixed(2),
          worst: Math.max(...itemsWithCost.map(i => i.costPrice / i.wearCount)).toFixed(2),
        }
      : null;

    // Style diversity from calendar entries
    const styleCount = {};
    calendarEntries.forEach(e => {
      if (e.styleTag) styleCount[e.styleTag] = (styleCount[e.styleTag] || 0) + 1;
    });
    const totalTagged = Object.values(styleCount).reduce((a, b) => a + b, 0);
    const styleDiversity = Object.entries(styleCount)
      .sort((a, b) => b[1] - a[1])
      .map(([style, count]) => ({
        style,
        count,
        percentage: totalTagged > 0 ? ((count / totalTagged) * 100).toFixed(1) : 0,
      }));

    res.json({
      success: true,
      stats: {
        totalItems: items.length,
        totalOutfitsLogged: calendarEntries.length,
        totalSavedOutfits: savedOutfits,
        categoryBreakdown: sortedCategories,
        mostWorn,
        leastWorn,
        costStats,
        styleDiversity,
      },
    });
  } catch (err) {
    next(err);
  }
};
