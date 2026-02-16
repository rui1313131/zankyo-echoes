// ===== SAVE SYSTEM — LocalStorage persistence =====

const SAVE_KEY = 'zankyo_save_v1';

export class SaveSystem {
  static save(state) {
    try {
      const data = {
        version: 1,
        timestamp: Date.now(),
        chapter: state.chapter,
        hp: state.hp,
        maxHp: state.maxHp,
        mana: state.mana,
        maxMana: state.maxMana,
        inventory: state.inventory,
        equipped: state.equipped,
        equipmentBag: state.equipmentBag,
        skills: state.skills,
        combatElements: state.combatElements,
        combatStats: state.combatStats,
        totalKills: state.totalKills,
        playTime: state.playTime,
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.warn('Save failed:', e);
      return false;
    }
  }

  static load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data.version !== 1) return null;
      return data;
    } catch (e) {
      console.warn('Load failed:', e);
      return null;
    }
  }

  static hasSave() {
    return localStorage.getItem(SAVE_KEY) !== null;
  }

  static deleteSave() {
    localStorage.removeItem(SAVE_KEY);
  }

  static getSaveInfo() {
    const data = SaveSystem.load();
    if (!data) return null;
    return {
      chapter: data.chapter,
      playTime: data.playTime,
      totalKills: data.totalKills,
      date: new Date(data.timestamp).toLocaleDateString(),
    };
  }
}
