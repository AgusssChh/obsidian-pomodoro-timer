/* This plugin is forked from the original Pomodoro Timer plugin. 
Pull Request link from original plugin: https://github.com/eatgrass/obsidian-pomodoro-timer/pull/69, 
.js file from https://gist.github.com/AmadeusJJ/ec2afea1943540807eefc46e8f7e4994 (raw view https://gist.githubusercontent.com/AmadeusJJ/ec2afea1943540807eefc46e8f7e4994/raw/8e0e7fb1ba75b32105f7a1738e072613c2eedd35/main.js) */

"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};

// node_modules/obsidian-daily-notes-interface/dist/main.js
var require_main = __commonJS({
  "node_modules/obsidian-daily-notes-interface/dist/main.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var obsidian = require("obsidian");
    var DEFAULT_DAILY_NOTE_FORMAT = "YYYY-MM-DD";
    var DEFAULT_WEEKLY_NOTE_FORMAT = "gggg-[W]ww";
    var DEFAULT_MONTHLY_NOTE_FORMAT = "YYYY-MM";
    var DEFAULT_QUARTERLY_NOTE_FORMAT = "YYYY-[Q]Q";
    var DEFAULT_YEARLY_NOTE_FORMAT = "YYYY";
    function shouldUsePeriodicNotesSettings(periodicity) {
      var _a, _b;
      const periodicNotes = window.app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a[periodicity]) == null ? void 0 : _b.enabled);
    }
    function getDailyNoteSettings() {
      var _a, _b, _c, _d;
      try {
        const { internalPlugins, plugins } = window.app;
        if (shouldUsePeriodicNotesSettings("daily")) {
          const { format: format2, folder: folder2, template: template2 } = ((_b = (_a = plugins.getPlugin("periodic-notes")) == null ? void 0 : _a.settings) == null ? void 0 : _b.daily) || {};
          return {
            format: format2 || DEFAULT_DAILY_NOTE_FORMAT,
            folder: (folder2 == null ? void 0 : folder2.trim()) || "",
            template: (template2 == null ? void 0 : template2.trim()) || ""
          };
        }
        const { folder, format, template } = ((_d = (_c = internalPlugins.getPluginById("daily-notes")) == null ? void 0 : _c.instance) == null ? void 0 : _d.options) || {};
        return {
          format: format || DEFAULT_DAILY_NOTE_FORMAT,
          folder: (folder == null ? void 0 : folder.trim()) || "",
          template: (template == null ? void 0 : template.trim()) || ""
        };
      } catch (err) {
        console.info("No custom daily note settings found!", err);
      }
    }
    function getWeeklyNoteSettings() {
      var _a, _b, _c, _d, _e, _f, _g;
      try {
        const pluginManager = window.app.plugins;
        const calendarSettings = (_a = pluginManager.getPlugin("calendar")) == null ? void 0 : _a.options;
        const periodicNotesSettings = (_c = (_b = pluginManager.getPlugin("periodic-notes")) == null ? void 0 : _b.settings) == null ? void 0 : _c.weekly;
        if (shouldUsePeriodicNotesSettings("weekly")) {
          return {
            format: periodicNotesSettings.format || DEFAULT_WEEKLY_NOTE_FORMAT,
            folder: ((_d = periodicNotesSettings.folder) == null ? void 0 : _d.trim()) || "",
            template: ((_e = periodicNotesSettings.template) == null ? void 0 : _e.trim()) || ""
          };
        }
        const settings2 = calendarSettings || {};
        return {
          format: settings2.weeklyNoteFormat || DEFAULT_WEEKLY_NOTE_FORMAT,
          folder: ((_f = settings2.weeklyNoteFolder) == null ? void 0 : _f.trim()) || "",
          template: ((_g = settings2.weeklyNoteTemplate) == null ? void 0 : _g.trim()) || ""
        };
      } catch (err) {
        console.info("No custom weekly note settings found!", err);
      }
    }
    function getMonthlyNoteSettings() {
      var _a, _b, _c, _d;
      const pluginManager = window.app.plugins;
      try {
        const settings2 = shouldUsePeriodicNotesSettings("monthly") && ((_b = (_a = pluginManager.getPlugin("periodic-notes")) == null ? void 0 : _a.settings) == null ? void 0 : _b.monthly) || {};
        return {
          format: settings2.format || DEFAULT_MONTHLY_NOTE_FORMAT,
          folder: ((_c = settings2.folder) == null ? void 0 : _c.trim()) || "",
          template: ((_d = settings2.template) == null ? void 0 : _d.trim()) || ""
        };
      } catch (err) {
        console.info("No custom monthly note settings found!", err);
      }
    }
    function getQuarterlyNoteSettings() {
      var _a, _b, _c, _d;
      const pluginManager = window.app.plugins;
      try {
        const settings2 = shouldUsePeriodicNotesSettings("quarterly") && ((_b = (_a = pluginManager.getPlugin("periodic-notes")) == null ? void 0 : _a.settings) == null ? void 0 : _b.quarterly) || {};
        return {
          format: settings2.format || DEFAULT_QUARTERLY_NOTE_FORMAT,
          folder: ((_c = settings2.folder) == null ? void 0 : _c.trim()) || "",
          template: ((_d = settings2.template) == null ? void 0 : _d.trim()) || ""
        };
      } catch (err) {
        console.info("No custom quarterly note settings found!", err);
      }
    }
    function getYearlyNoteSettings() {
      var _a, _b, _c, _d;
      const pluginManager = window.app.plugins;
      try {
        const settings2 = shouldUsePeriodicNotesSettings("yearly") && ((_b = (_a = pluginManager.getPlugin("periodic-notes")) == null ? void 0 : _a.settings) == null ? void 0 : _b.yearly) || {};
        return {
          format: settings2.format || DEFAULT_YEARLY_NOTE_FORMAT,
          folder: ((_c = settings2.folder) == null ? void 0 : _c.trim()) || "",
          template: ((_d = settings2.template) == null ? void 0 : _d.trim()) || ""
        };
      } catch (err) {
        console.info("No custom yearly note settings found!", err);
      }
    }
    function join2(...partSegments) {
      let parts = [];
      for (let i = 0, l = partSegments.length; i < l; i++) {
        parts = parts.concat(partSegments[i].split("/"));
      }
      const newParts = [];
      for (let i = 0, l = parts.length; i < l; i++) {
        const part = parts[i];
        if (!part || part === ".")
          continue;
        else
          newParts.push(part);
      }
      if (parts[0] === "")
        newParts.unshift("");
      return newParts.join("/");
    }
    function basename(fullPath) {
      let base = fullPath.substring(fullPath.lastIndexOf("/") + 1);
      if (base.lastIndexOf(".") != -1)
        base = base.substring(0, base.lastIndexOf("."));
      return base;
    }
    async function ensureFolderExists(path) {
      const dirs = path.replace(/\\/g, "/").split("/");
      dirs.pop();
      if (dirs.length) {
        const dir = join2(...dirs);
        if (!window.app.vault.getAbstractFileByPath(dir)) {
          await window.app.vault.createFolder(dir);
        }
      }
    }
    async function getNotePath(directory, filename) {
      if (!filename.endsWith(".md")) {
        filename += ".md";
      }
      const path = obsidian.normalizePath(join2(directory, filename));
      await ensureFolderExists(path);
      return path;
    }
    async function getTemplateInfo(template) {
      const { metadataCache, vault } = window.app;
      const templatePath = obsidian.normalizePath(template);
      if (templatePath === "/") {
        return Promise.resolve(["", null]);
      }
      try {
        const templateFile = metadataCache.getFirstLinkpathDest(templatePath, "");
        const contents = await vault.cachedRead(templateFile);
        const IFoldInfo = window.app.foldManager.load(templateFile);
        return [contents, IFoldInfo];
      } catch (err) {
        console.error(`Failed to read the daily note template '${templatePath}'`, err);
        new obsidian.Notice("Failed to read the daily note template");
        return ["", null];
      }
    }
    function getDateUID(date, granularity = "day") {
      const ts = date.clone().startOf(granularity).format();
      return `${granularity}-${ts}`;
    }
    function removeEscapedCharacters(format) {
      return format.replace(/\[[^\]]*\]/g, "");
    }
    function isFormatAmbiguous(format, granularity) {
      if (granularity === "week") {
        const cleanFormat = removeEscapedCharacters(format);
        return /w{1,2}/i.test(cleanFormat) && (/M{1,4}/.test(cleanFormat) || /D{1,4}/.test(cleanFormat));
      }
      return false;
    }
    function getDateFromFile(file, granularity) {
      return getDateFromFilename(file.basename, granularity);
    }
    function getDateFromPath(path, granularity) {
      return getDateFromFilename(basename(path), granularity);
    }
    function getDateFromFilename(filename, granularity) {
      const getSettings = {
        day: getDailyNoteSettings,
        week: getWeeklyNoteSettings,
        month: getMonthlyNoteSettings,
        quarter: getQuarterlyNoteSettings,
        year: getYearlyNoteSettings
      };
      const format = getSettings[granularity]().format.split("/").pop();
      const noteDate = window.moment(filename, format, true);
      if (!noteDate.isValid()) {
        return null;
      }
      if (isFormatAmbiguous(format, granularity)) {
        if (granularity === "week") {
          const cleanFormat = removeEscapedCharacters(format);
          if (/w{1,2}/i.test(cleanFormat)) {
            return window.moment(
              filename,
              // If format contains week, remove day & month formatting
              format.replace(/M{1,4}/g, "").replace(/D{1,4}/g, ""),
              false
            );
          }
        }
      }
      return noteDate;
    }
    var DailyNotesFolderMissingError = class extends Error {
    };
    async function createDailyNote2(date) {
      const app = window.app;
      const { vault } = app;
      const moment4 = window.moment;
      const { template, format, folder } = getDailyNoteSettings();
      const [templateContents, IFoldInfo] = await getTemplateInfo(template);
      const filename = date.format(format);
      const normalizedPath = await getNotePath(folder, filename);
      try {
        const createdFile = await vault.create(normalizedPath, templateContents.replace(/{{\s*date\s*}}/gi, filename).replace(/{{\s*time\s*}}/gi, moment4().format("HH:mm")).replace(/{{\s*title\s*}}/gi, filename).replace(/{{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?}}/gi, (_, _timeOrDate, calc, timeDelta, unit, momentFormat) => {
          const now2 = moment4();
          const currentDate = date.clone().set({
            hour: now2.get("hour"),
            minute: now2.get("minute"),
            second: now2.get("second")
          });
          if (calc) {
            currentDate.add(parseInt(timeDelta, 10), unit);
          }
          if (momentFormat) {
            return currentDate.format(momentFormat.substring(1).trim());
          }
          return currentDate.format(format);
        }).replace(/{{\s*yesterday\s*}}/gi, date.clone().subtract(1, "day").format(format)).replace(/{{\s*tomorrow\s*}}/gi, date.clone().add(1, "d").format(format)));
        app.foldManager.save(createdFile, IFoldInfo);
        return createdFile;
      } catch (err) {
        console.error(`Failed to create file: '${normalizedPath}'`, err);
        new obsidian.Notice("Unable to create new file.");
      }
    }
    function getDailyNote2(date, dailyNotes) {
      var _a;
      return (_a = dailyNotes[getDateUID(date, "day")]) != null ? _a : null;
    }
    function getAllDailyNotes2() {
      const { vault } = window.app;
      const { folder } = getDailyNoteSettings();
      const dailyNotesFolder = vault.getAbstractFileByPath(obsidian.normalizePath(folder));
      if (!dailyNotesFolder) {
        throw new DailyNotesFolderMissingError("Failed to find daily notes folder");
      }
      const dailyNotes = {};
      obsidian.Vault.recurseChildren(dailyNotesFolder, (note) => {
        if (note instanceof obsidian.TFile) {
          const date = getDateFromFile(note, "day");
          if (date) {
            const dateString = getDateUID(date, "day");
            dailyNotes[dateString] = note;
          }
        }
      });
      return dailyNotes;
    }
    var WeeklyNotesFolderMissingError = class extends Error {
    };
    function getDaysOfWeek() {
      const { moment: moment4 } = window;
      let weekStart = moment4.localeData()._week.dow;
      const daysOfWeek = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"
      ];
      while (weekStart) {
        daysOfWeek.push(daysOfWeek.shift());
        weekStart--;
      }
      return daysOfWeek;
    }
    function getDayOfWeekNumericalValue(dayOfWeekName) {
      return getDaysOfWeek().indexOf(dayOfWeekName.toLowerCase());
    }
    async function createWeeklyNote2(date) {
      const { vault } = window.app;
      const { template, format, folder } = getWeeklyNoteSettings();
      const [templateContents, IFoldInfo] = await getTemplateInfo(template);
      const filename = date.format(format);
      const normalizedPath = await getNotePath(folder, filename);
      try {
        const createdFile = await vault.create(normalizedPath, templateContents.replace(/{{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?}}/gi, (_, _timeOrDate, calc, timeDelta, unit, momentFormat) => {
          const now2 = window.moment();
          const currentDate = date.clone().set({
            hour: now2.get("hour"),
            minute: now2.get("minute"),
            second: now2.get("second")
          });
          if (calc) {
            currentDate.add(parseInt(timeDelta, 10), unit);
          }
          if (momentFormat) {
            return currentDate.format(momentFormat.substring(1).trim());
          }
          return currentDate.format(format);
        }).replace(/{{\s*title\s*}}/gi, filename).replace(/{{\s*time\s*}}/gi, window.moment().format("HH:mm")).replace(/{{\s*(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\s*:(.*?)}}/gi, (_, dayOfWeek, momentFormat) => {
          const day = getDayOfWeekNumericalValue(dayOfWeek);
          return date.weekday(day).format(momentFormat.trim());
        }));
        window.app.foldManager.save(createdFile, IFoldInfo);
        return createdFile;
      } catch (err) {
        console.error(`Failed to create file: '${normalizedPath}'`, err);
        new obsidian.Notice("Unable to create new file.");
      }
    }
    function getWeeklyNote2(date, weeklyNotes) {
      var _a;
      return (_a = weeklyNotes[getDateUID(date, "week")]) != null ? _a : null;
    }
    function getAllWeeklyNotes2() {
      const weeklyNotes = {};
      if (!appHasWeeklyNotesPluginLoaded2()) {
        return weeklyNotes;
      }
      const { vault } = window.app;
      const { folder } = getWeeklyNoteSettings();
      const weeklyNotesFolder = vault.getAbstractFileByPath(obsidian.normalizePath(folder));
      if (!weeklyNotesFolder) {
        throw new WeeklyNotesFolderMissingError("Failed to find weekly notes folder");
      }
      obsidian.Vault.recurseChildren(weeklyNotesFolder, (note) => {
        if (note instanceof obsidian.TFile) {
          const date = getDateFromFile(note, "week");
          if (date) {
            const dateString = getDateUID(date, "week");
            weeklyNotes[dateString] = note;
          }
        }
      });
      return weeklyNotes;
    }
    var MonthlyNotesFolderMissingError = class extends Error {
    };
    async function createMonthlyNote(date) {
      const { vault } = window.app;
      const { template, format, folder } = getMonthlyNoteSettings();
      const [templateContents, IFoldInfo] = await getTemplateInfo(template);
      const filename = date.format(format);
      const normalizedPath = await getNotePath(folder, filename);
      try {
        const createdFile = await vault.create(normalizedPath, templateContents.replace(/{{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?}}/gi, (_, _timeOrDate, calc, timeDelta, unit, momentFormat) => {
          const now2 = window.moment();
          const currentDate = date.clone().set({
            hour: now2.get("hour"),
            minute: now2.get("minute"),
            second: now2.get("second")
          });
          if (calc) {
            currentDate.add(parseInt(timeDelta, 10), unit);
          }
          if (momentFormat) {
            return currentDate.format(momentFormat.substring(1).trim());
          }
          return currentDate.format(format);
        }).replace(/{{\s*date\s*}}/gi, filename).replace(/{{\s*time\s*}}/gi, window.moment().format("HH:mm")).replace(/{{\s*title\s*}}/gi, filename));
        window.app.foldManager.save(createdFile, IFoldInfo);
        return createdFile;
      } catch (err) {
        console.error(`Failed to create file: '${normalizedPath}'`, err);
        new obsidian.Notice("Unable to create new file.");
      }
    }
    function getMonthlyNote(date, monthlyNotes) {
      var _a;
      return (_a = monthlyNotes[getDateUID(date, "month")]) != null ? _a : null;
    }
    function getAllMonthlyNotes() {
      const monthlyNotes = {};
      if (!appHasMonthlyNotesPluginLoaded()) {
        return monthlyNotes;
      }
      const { vault } = window.app;
      const { folder } = getMonthlyNoteSettings();
      const monthlyNotesFolder = vault.getAbstractFileByPath(obsidian.normalizePath(folder));
      if (!monthlyNotesFolder) {
        throw new MonthlyNotesFolderMissingError("Failed to find monthly notes folder");
      }
      obsidian.Vault.recurseChildren(monthlyNotesFolder, (note) => {
        if (note instanceof obsidian.TFile) {
          const date = getDateFromFile(note, "month");
          if (date) {
            const dateString = getDateUID(date, "month");
            monthlyNotes[dateString] = note;
          }
        }
      });
      return monthlyNotes;
    }
    var QuarterlyNotesFolderMissingError = class extends Error {
    };
    async function createQuarterlyNote(date) {
      const { vault } = window.app;
      const { template, format, folder } = getQuarterlyNoteSettings();
      const [templateContents, IFoldInfo] = await getTemplateInfo(template);
      const filename = date.format(format);
      const normalizedPath = await getNotePath(folder, filename);
      try {
        const createdFile = await vault.create(normalizedPath, templateContents.replace(/{{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?}}/gi, (_, _timeOrDate, calc, timeDelta, unit, momentFormat) => {
          const now2 = window.moment();
          const currentDate = date.clone().set({
            hour: now2.get("hour"),
            minute: now2.get("minute"),
            second: now2.get("second")
          });
          if (calc) {
            currentDate.add(parseInt(timeDelta, 10), unit);
          }
          if (momentFormat) {
            return currentDate.format(momentFormat.substring(1).trim());
          }
          return currentDate.format(format);
        }).replace(/{{\s*date\s*}}/gi, filename).replace(/{{\s*time\s*}}/gi, window.moment().format("HH:mm")).replace(/{{\s*title\s*}}/gi, filename));
        window.app.foldManager.save(createdFile, IFoldInfo);
        return createdFile;
      } catch (err) {
        console.error(`Failed to create file: '${normalizedPath}'`, err);
        new obsidian.Notice("Unable to create new file.");
      }
    }
    function getQuarterlyNote(date, quarterly) {
      var _a;
      return (_a = quarterly[getDateUID(date, "quarter")]) != null ? _a : null;
    }
    function getAllQuarterlyNotes() {
      const quarterly = {};
      if (!appHasQuarterlyNotesPluginLoaded()) {
        return quarterly;
      }
      const { vault } = window.app;
      const { folder } = getQuarterlyNoteSettings();
      const quarterlyFolder = vault.getAbstractFileByPath(obsidian.normalizePath(folder));
      if (!quarterlyFolder) {
        throw new QuarterlyNotesFolderMissingError("Failed to find quarterly notes folder");
      }
      obsidian.Vault.recurseChildren(quarterlyFolder, (note) => {
        if (note instanceof obsidian.TFile) {
          const date = getDateFromFile(note, "quarter");
          if (date) {
            const dateString = getDateUID(date, "quarter");
            quarterly[dateString] = note;
          }
        }
      });
      return quarterly;
    }
    var YearlyNotesFolderMissingError = class extends Error {
    };
    async function createYearlyNote(date) {
      const { vault } = window.app;
      const { template, format, folder } = getYearlyNoteSettings();
      const [templateContents, IFoldInfo] = await getTemplateInfo(template);
      const filename = date.format(format);
      const normalizedPath = await getNotePath(folder, filename);
      try {
        const createdFile = await vault.create(normalizedPath, templateContents.replace(/{{\s*(date|time)\s*(([+-]\d+)([yqmwdhs]))?\s*(:.+?)?}}/gi, (_, _timeOrDate, calc, timeDelta, unit, momentFormat) => {
          const now2 = window.moment();
          const currentDate = date.clone().set({
            hour: now2.get("hour"),
            minute: now2.get("minute"),
            second: now2.get("second")
          });
          if (calc) {
            currentDate.add(parseInt(timeDelta, 10), unit);
          }
          if (momentFormat) {
            return currentDate.format(momentFormat.substring(1).trim());
          }
          return currentDate.format(format);
        }).replace(/{{\s*date\s*}}/gi, filename).replace(/{{\s*time\s*}}/gi, window.moment().format("HH:mm")).replace(/{{\s*title\s*}}/gi, filename));
        window.app.foldManager.save(createdFile, IFoldInfo);
        return createdFile;
      } catch (err) {
        console.error(`Failed to create file: '${normalizedPath}'`, err);
        new obsidian.Notice("Unable to create new file.");
      }
    }
    function getYearlyNote(date, yearlyNotes) {
      var _a;
      return (_a = yearlyNotes[getDateUID(date, "year")]) != null ? _a : null;
    }
    function getAllYearlyNotes() {
      const yearlyNotes = {};
      if (!appHasYearlyNotesPluginLoaded()) {
        return yearlyNotes;
      }
      const { vault } = window.app;
      const { folder } = getYearlyNoteSettings();
      const yearlyNotesFolder = vault.getAbstractFileByPath(obsidian.normalizePath(folder));
      if (!yearlyNotesFolder) {
        throw new YearlyNotesFolderMissingError("Failed to find yearly notes folder");
      }
      obsidian.Vault.recurseChildren(yearlyNotesFolder, (note) => {
        if (note instanceof obsidian.TFile) {
          const date = getDateFromFile(note, "year");
          if (date) {
            const dateString = getDateUID(date, "year");
            yearlyNotes[dateString] = note;
          }
        }
      });
      return yearlyNotes;
    }
    function appHasDailyNotesPluginLoaded2() {
      var _a, _b;
      const { app } = window;
      const dailyNotesPlugin = app.internalPlugins.plugins["daily-notes"];
      if (dailyNotesPlugin && dailyNotesPlugin.enabled) {
        return true;
      }
      const periodicNotes = app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a.daily) == null ? void 0 : _b.enabled);
    }
    function appHasWeeklyNotesPluginLoaded2() {
      var _a, _b;
      const { app } = window;
      if (app.plugins.getPlugin("calendar")) {
        return true;
      }
      const periodicNotes = app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a.weekly) == null ? void 0 : _b.enabled);
    }
    function appHasMonthlyNotesPluginLoaded() {
      var _a, _b;
      const { app } = window;
      const periodicNotes = app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a.monthly) == null ? void 0 : _b.enabled);
    }
    function appHasQuarterlyNotesPluginLoaded() {
      var _a, _b;
      const { app } = window;
      const periodicNotes = app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a.quarterly) == null ? void 0 : _b.enabled);
    }
    function appHasYearlyNotesPluginLoaded() {
      var _a, _b;
      const { app } = window;
      const periodicNotes = app.plugins.getPlugin("periodic-notes");
      return periodicNotes && ((_b = (_a = periodicNotes.settings) == null ? void 0 : _a.yearly) == null ? void 0 : _b.enabled);
    }
    function getPeriodicNoteSettings(granularity) {
      const getSettings = {
        day: getDailyNoteSettings,
        week: getWeeklyNoteSettings,
        month: getMonthlyNoteSettings,
        quarter: getQuarterlyNoteSettings,
        year: getYearlyNoteSettings
      }[granularity];
      return getSettings();
    }
    function createPeriodicNote(granularity, date) {
      const createFn = {
        day: createDailyNote2,
        month: createMonthlyNote,
        week: createWeeklyNote2
      };
      return createFn[granularity](date);
    }
    exports.DEFAULT_DAILY_NOTE_FORMAT = DEFAULT_DAILY_NOTE_FORMAT;
    exports.DEFAULT_MONTHLY_NOTE_FORMAT = DEFAULT_MONTHLY_NOTE_FORMAT;
    exports.DEFAULT_QUARTERLY_NOTE_FORMAT = DEFAULT_QUARTERLY_NOTE_FORMAT;
    exports.DEFAULT_WEEKLY_NOTE_FORMAT = DEFAULT_WEEKLY_NOTE_FORMAT;
    exports.DEFAULT_YEARLY_NOTE_FORMAT = DEFAULT_YEARLY_NOTE_FORMAT;
    exports.appHasDailyNotesPluginLoaded = appHasDailyNotesPluginLoaded2;
    exports.appHasMonthlyNotesPluginLoaded = appHasMonthlyNotesPluginLoaded;
    exports.appHasQuarterlyNotesPluginLoaded = appHasQuarterlyNotesPluginLoaded;
    exports.appHasWeeklyNotesPluginLoaded = appHasWeeklyNotesPluginLoaded2;
    exports.appHasYearlyNotesPluginLoaded = appHasYearlyNotesPluginLoaded;
    exports.createDailyNote = createDailyNote2;
    exports.createMonthlyNote = createMonthlyNote;
    exports.createPeriodicNote = createPeriodicNote;
    exports.createQuarterlyNote = createQuarterlyNote;
    exports.createWeeklyNote = createWeeklyNote2;
    exports.createYearlyNote = createYearlyNote;
    exports.getAllDailyNotes = getAllDailyNotes2;
    exports.getAllMonthlyNotes = getAllMonthlyNotes;
    exports.getAllQuarterlyNotes = getAllQuarterlyNotes;
    exports.getAllWeeklyNotes = getAllWeeklyNotes2;
    exports.getAllYearlyNotes = getAllYearlyNotes;
    exports.getDailyNote = getDailyNote2;
    exports.getDailyNoteSettings = getDailyNoteSettings;
    exports.getDateFromFile = getDateFromFile;
    exports.getDateFromPath = getDateFromPath;
    exports.getDateUID = getDateUID;
    exports.getMonthlyNote = getMonthlyNote;
    exports.getMonthlyNoteSettings = getMonthlyNoteSettings;
    exports.getPeriodicNoteSettings = getPeriodicNoteSettings;
    exports.getQuarterlyNote = getQuarterlyNote;
    exports.getQuarterlyNoteSettings = getQuarterlyNoteSettings;
    exports.getTemplateInfo = getTemplateInfo;
    exports.getWeeklyNote = getWeeklyNote2;
    exports.getWeeklyNoteSettings = getWeeklyNoteSettings;
    exports.getYearlyNote = getYearlyNote;
    exports.getYearlyNoteSettings = getYearlyNoteSettings;
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => PomodoroTimerPlugin
});
module.exports = __toCommonJS(main_exports);

// src/TimerView.ts
var import_obsidian4 = require("obsidian");

// node_modules/svelte/src/runtime/internal/utils.js
function noop() {
}
function run(fn) {
  return fn();
}
function blank_object() {
  return /* @__PURE__ */ Object.create(null);
}
function run_all(fns) {
  fns.forEach(run);
}
function is_function(thing) {
  return typeof thing === "function";
}
function safe_not_equal(a, b) {
  return a != a ? b == b : a !== b || a && typeof a === "object" || typeof a === "function";
}
function is_empty(obj) {
  return Object.keys(obj).length === 0;
}
function subscribe(store, ...callbacks) {
  if (store == null) {
    for (const callback of callbacks) {
      callback(void 0);
    }
    return noop;
  }
  const unsub = store.subscribe(...callbacks);
  return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
}
function component_subscribe(component, store, callback) {
  component.$$.on_destroy.push(subscribe(store, callback));
}

// node_modules/svelte/src/runtime/internal/globals.js
var globals = typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : (
  // @ts-ignore Node typings have this
  global
);

// node_modules/svelte/src/runtime/internal/ResizeObserverSingleton.js
var ResizeObserverSingleton = class {
  /** @param {ResizeObserverOptions} options */
  constructor(options) {
    /**
     * @private
     * @readonly
     * @type {WeakMap<Element, import('./private.js').Listener>}
     */
    __publicField(this, "_listeners", "WeakMap" in globals ? /* @__PURE__ */ new WeakMap() : void 0);
    /**
     * @private
     * @type {ResizeObserver}
     */
    __publicField(this, "_observer");
    /** @type {ResizeObserverOptions} */
    __publicField(this, "options");
    this.options = options;
  }
  /**
   * @param {Element} element
   * @param {import('./private.js').Listener} listener
   * @returns {() => void}
   */
  observe(element2, listener) {
    this._listeners.set(element2, listener);
    this._getObserver().observe(element2, this.options);
    return () => {
      this._listeners.delete(element2);
      this._observer.unobserve(element2);
    };
  }
  /**
   * @private
   */
  _getObserver() {
    var _a;
    return (_a = this._observer) != null ? _a : this._observer = new ResizeObserver((entries) => {
      var _a2;
      for (const entry of entries) {
        ResizeObserverSingleton.entries.set(entry.target, entry);
        (_a2 = this._listeners.get(entry.target)) == null ? void 0 : _a2(entry);
      }
    });
  }
};
ResizeObserverSingleton.entries = "WeakMap" in globals ? /* @__PURE__ */ new WeakMap() : void 0;

// node_modules/svelte/src/runtime/internal/dom.js
var is_hydrating = false;
function start_hydrating() {
  is_hydrating = true;
}
function end_hydrating() {
  is_hydrating = false;
}
function append(target, node) {
  target.appendChild(node);
}
function append_styles(target, style_sheet_id, styles) {
  const append_styles_to = get_root_for_style(target);
  if (!append_styles_to.getElementById(style_sheet_id)) {
    const style = element("style");
    style.id = style_sheet_id;
    style.textContent = styles;
    append_stylesheet(append_styles_to, style);
  }
}
function get_root_for_style(node) {
  if (!node)
    return document;
  const root = node.getRootNode ? node.getRootNode() : node.ownerDocument;
  if (root && /** @type {ShadowRoot} */
  root.host) {
    return (
      /** @type {ShadowRoot} */
      root
    );
  }
  return node.ownerDocument;
}
function append_stylesheet(node, style) {
  append(
    /** @type {Document} */
    node.head || node,
    style
  );
  return style.sheet;
}
function insert(target, node, anchor) {
  target.insertBefore(node, anchor || null);
}
function detach(node) {
  if (node.parentNode) {
    node.parentNode.removeChild(node);
  }
}
function destroy_each(iterations, detaching) {
  for (let i = 0; i < iterations.length; i += 1) {
    if (iterations[i])
      iterations[i].d(detaching);
  }
}
function element(name) {
  return document.createElement(name);
}
function svg_element(name) {
  return document.createElementNS("http://www.w3.org/2000/svg", name);
}
function text(data) {
  return document.createTextNode(data);
}
function space() {
  return text(" ");
}
function empty() {
  return text("");
}
function listen(node, event, handler, options) {
  node.addEventListener(event, handler, options);
  return () => node.removeEventListener(event, handler, options);
}
function attr(node, attribute, value) {
  if (value == null)
    node.removeAttribute(attribute);
  else if (node.getAttribute(attribute) !== value)
    node.setAttribute(attribute, value);
}
function children(element2) {
  return Array.from(element2.childNodes);
}
function set_data(text2, data) {
  data = "" + data;
  if (text2.data === data)
    return;
  text2.data = /** @type {string} */
  data;
}
function set_input_value(input, value) {
  input.value = value == null ? "" : value;
}
function set_style(node, key, value, important) {
  if (value == null) {
    node.style.removeProperty(key);
  } else {
    node.style.setProperty(key, value, important ? "important" : "");
  }
}
function get_custom_elements_slots(element2) {
  const result = {};
  element2.childNodes.forEach(
    /** @param {Element} node */
    (node) => {
      result[node.slot || "default"] = true;
    }
  );
  return result;
}

// node_modules/svelte/src/runtime/internal/lifecycle.js
var current_component;
function set_current_component(component) {
  current_component = component;
}
function get_current_component() {
  if (!current_component)
    throw new Error("Function called outside component initialization");
  return current_component;
}
function afterUpdate(fn) {
  get_current_component().$$.after_update.push(fn);
}

// node_modules/svelte/src/runtime/internal/scheduler.js
var dirty_components = [];
var binding_callbacks = [];
var render_callbacks = [];
var flush_callbacks = [];
var resolved_promise = /* @__PURE__ */ Promise.resolve();
var update_scheduled = false;
function schedule_update() {
  if (!update_scheduled) {
    update_scheduled = true;
    resolved_promise.then(flush);
  }
}
function add_render_callback(fn) {
  render_callbacks.push(fn);
}
var seen_callbacks = /* @__PURE__ */ new Set();
var flushidx = 0;
function flush() {
  if (flushidx !== 0) {
    return;
  }
  const saved_component = current_component;
  do {
    try {
      while (flushidx < dirty_components.length) {
        const component = dirty_components[flushidx];
        flushidx++;
        set_current_component(component);
        update(component.$$);
      }
    } catch (e) {
      dirty_components.length = 0;
      flushidx = 0;
      throw e;
    }
    set_current_component(null);
    dirty_components.length = 0;
    flushidx = 0;
    while (binding_callbacks.length)
      binding_callbacks.pop()();
    for (let i = 0; i < render_callbacks.length; i += 1) {
      const callback = render_callbacks[i];
      if (!seen_callbacks.has(callback)) {
        seen_callbacks.add(callback);
        callback();
      }
    }
    render_callbacks.length = 0;
  } while (dirty_components.length);
  while (flush_callbacks.length) {
    flush_callbacks.pop()();
  }
  update_scheduled = false;
  seen_callbacks.clear();
  set_current_component(saved_component);
}
function update($$) {
  if ($$.fragment !== null) {
    $$.update();
    run_all($$.before_update);
    const dirty = $$.dirty;
    $$.dirty = [-1];
    $$.fragment && $$.fragment.p($$.ctx, dirty);
    $$.after_update.forEach(add_render_callback);
  }
}
function flush_render_callbacks(fns) {
  const filtered = [];
  const targets = [];
  render_callbacks.forEach((c) => fns.indexOf(c) === -1 ? filtered.push(c) : targets.push(c));
  targets.forEach((c) => c());
  render_callbacks = filtered;
}

// node_modules/svelte/src/runtime/internal/transitions.js
var outroing = /* @__PURE__ */ new Set();
var outros;
function group_outros() {
  outros = {
    r: 0,
    c: [],
    p: outros
    // parent group
  };
}
function check_outros() {
  if (!outros.r) {
    run_all(outros.c);
  }
  outros = outros.p;
}
function transition_in(block, local) {
  if (block && block.i) {
    outroing.delete(block);
    block.i(local);
  }
}
function transition_out(block, local, detach2, callback) {
  if (block && block.o) {
    if (outroing.has(block))
      return;
    outroing.add(block);
    outros.c.push(() => {
      outroing.delete(block);
      if (callback) {
        if (detach2)
          block.d(1);
        callback();
      }
    });
    block.o(local);
  } else if (callback) {
    callback();
  }
}

// node_modules/svelte/src/runtime/internal/each.js
function ensure_array_like(array_like_or_iterator) {
  return (array_like_or_iterator == null ? void 0 : array_like_or_iterator.length) !== void 0 ? array_like_or_iterator : Array.from(array_like_or_iterator);
}

// node_modules/svelte/src/shared/boolean_attributes.js
var _boolean_attributes = (
  /** @type {const} */
  [
    "allowfullscreen",
    "allowpaymentrequest",
    "async",
    "autofocus",
    "autoplay",
    "checked",
    "controls",
    "default",
    "defer",
    "disabled",
    "formnovalidate",
    "hidden",
    "inert",
    "ismap",
    "loop",
    "multiple",
    "muted",
    "nomodule",
    "novalidate",
    "open",
    "playsinline",
    "readonly",
    "required",
    "reversed",
    "selected"
  ]
);
var boolean_attributes = /* @__PURE__ */ new Set([..._boolean_attributes]);

// node_modules/svelte/src/runtime/internal/Component.js
function create_component(block) {
  block && block.c();
}
function mount_component(component, target, anchor) {
  const { fragment, after_update } = component.$$;
  fragment && fragment.m(target, anchor);
  add_render_callback(() => {
    const new_on_destroy = component.$$.on_mount.map(run).filter(is_function);
    if (component.$$.on_destroy) {
      component.$$.on_destroy.push(...new_on_destroy);
    } else {
      run_all(new_on_destroy);
    }
    component.$$.on_mount = [];
  });
  after_update.forEach(add_render_callback);
}
function destroy_component(component, detaching) {
  const $$ = component.$$;
  if ($$.fragment !== null) {
    flush_render_callbacks($$.after_update);
    run_all($$.on_destroy);
    $$.fragment && $$.fragment.d(detaching);
    $$.on_destroy = $$.fragment = null;
    $$.ctx = [];
  }
}
function make_dirty(component, i) {
  if (component.$$.dirty[0] === -1) {
    dirty_components.push(component);
    schedule_update();
    component.$$.dirty.fill(0);
  }
  component.$$.dirty[i / 31 | 0] |= 1 << i % 31;
}
function init(component, options, instance6, create_fragment6, not_equal, props, append_styles2 = null, dirty = [-1]) {
  const parent_component = current_component;
  set_current_component(component);
  const $$ = component.$$ = {
    fragment: null,
    ctx: [],
    // state
    props,
    update: noop,
    not_equal,
    bound: blank_object(),
    // lifecycle
    on_mount: [],
    on_destroy: [],
    on_disconnect: [],
    before_update: [],
    after_update: [],
    context: new Map(options.context || (parent_component ? parent_component.$$.context : [])),
    // everything else
    callbacks: blank_object(),
    dirty,
    skip_bound: false,
    root: options.target || parent_component.$$.root
  };
  append_styles2 && append_styles2($$.root);
  let ready = false;
  $$.ctx = instance6 ? instance6(component, options.props || {}, (i, ret, ...rest) => {
    const value = rest.length ? rest[0] : ret;
    if ($$.ctx && not_equal($$.ctx[i], $$.ctx[i] = value)) {
      if (!$$.skip_bound && $$.bound[i])
        $$.bound[i](value);
      if (ready)
        make_dirty(component, i);
    }
    return ret;
  }) : [];
  $$.update();
  ready = true;
  run_all($$.before_update);
  $$.fragment = create_fragment6 ? create_fragment6($$.ctx) : false;
  if (options.target) {
    if (options.hydrate) {
      start_hydrating();
      const nodes = children(options.target);
      $$.fragment && $$.fragment.l(nodes);
      nodes.forEach(detach);
    } else {
      $$.fragment && $$.fragment.c();
    }
    if (options.intro)
      transition_in(component.$$.fragment);
    mount_component(component, options.target, options.anchor);
    end_hydrating();
    flush();
  }
  set_current_component(parent_component);
}
var SvelteElement;
if (typeof HTMLElement === "function") {
  SvelteElement = class extends HTMLElement {
    constructor($$componentCtor, $$slots, use_shadow_dom) {
      super();
      /** The Svelte component constructor */
      __publicField(this, "$$ctor");
      /** Slots */
      __publicField(this, "$$s");
      /** The Svelte component instance */
      __publicField(this, "$$c");
      /** Whether or not the custom element is connected */
      __publicField(this, "$$cn", false);
      /** Component props data */
      __publicField(this, "$$d", {});
      /** `true` if currently in the process of reflecting component props back to attributes */
      __publicField(this, "$$r", false);
      /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
      __publicField(this, "$$p_d", {});
      /** @type {Record<string, Function[]>} Event listeners */
      __publicField(this, "$$l", {});
      /** @type {Map<Function, Function>} Event listener unsubscribe functions */
      __publicField(this, "$$l_u", /* @__PURE__ */ new Map());
      this.$$ctor = $$componentCtor;
      this.$$s = $$slots;
      if (use_shadow_dom) {
        this.attachShadow({ mode: "open" });
      }
    }
    addEventListener(type, listener, options) {
      this.$$l[type] = this.$$l[type] || [];
      this.$$l[type].push(listener);
      if (this.$$c) {
        const unsub = this.$$c.$on(type, listener);
        this.$$l_u.set(listener, unsub);
      }
      super.addEventListener(type, listener, options);
    }
    removeEventListener(type, listener, options) {
      super.removeEventListener(type, listener, options);
      if (this.$$c) {
        const unsub = this.$$l_u.get(listener);
        if (unsub) {
          unsub();
          this.$$l_u.delete(listener);
        }
      }
    }
    async connectedCallback() {
      this.$$cn = true;
      if (!this.$$c) {
        let create_slot = function(name) {
          return () => {
            let node;
            const obj = {
              c: function create() {
                node = element("slot");
                if (name !== "default") {
                  attr(node, "name", name);
                }
              },
              /**
               * @param {HTMLElement} target
               * @param {HTMLElement} [anchor]
               */
              m: function mount(target, anchor) {
                insert(target, node, anchor);
              },
              d: function destroy(detaching) {
                if (detaching) {
                  detach(node);
                }
              }
            };
            return obj;
          };
        };
        await Promise.resolve();
        if (!this.$$cn) {
          return;
        }
        const $$slots = {};
        const existing_slots = get_custom_elements_slots(this);
        for (const name of this.$$s) {
          if (name in existing_slots) {
            $$slots[name] = [create_slot(name)];
          }
        }
        for (const attribute of this.attributes) {
          const name = this.$$g_p(attribute.name);
          if (!(name in this.$$d)) {
            this.$$d[name] = get_custom_element_value(name, attribute.value, this.$$p_d, "toProp");
          }
        }
        this.$$c = new this.$$ctor({
          target: this.shadowRoot || this,
          props: {
            ...this.$$d,
            $$slots,
            $$scope: {
              ctx: []
            }
          }
        });
        const reflect_attributes = () => {
          this.$$r = true;
          for (const key in this.$$p_d) {
            this.$$d[key] = this.$$c.$$.ctx[this.$$c.$$.props[key]];
            if (this.$$p_d[key].reflect) {
              const attribute_value = get_custom_element_value(
                key,
                this.$$d[key],
                this.$$p_d,
                "toAttribute"
              );
              if (attribute_value == null) {
                this.removeAttribute(this.$$p_d[key].attribute || key);
              } else {
                this.setAttribute(this.$$p_d[key].attribute || key, attribute_value);
              }
            }
          }
          this.$$r = false;
        };
        this.$$c.$$.after_update.push(reflect_attributes);
        reflect_attributes();
        for (const type in this.$$l) {
          for (const listener of this.$$l[type]) {
            const unsub = this.$$c.$on(type, listener);
            this.$$l_u.set(listener, unsub);
          }
        }
        this.$$l = {};
      }
    }
    // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
    // and setting attributes through setAttribute etc, this is helpful
    attributeChangedCallback(attr2, _oldValue, newValue) {
      var _a;
      if (this.$$r)
        return;
      attr2 = this.$$g_p(attr2);
      this.$$d[attr2] = get_custom_element_value(attr2, newValue, this.$$p_d, "toProp");
      (_a = this.$$c) == null ? void 0 : _a.$set({ [attr2]: this.$$d[attr2] });
    }
    disconnectedCallback() {
      this.$$cn = false;
      Promise.resolve().then(() => {
        if (!this.$$cn) {
          this.$$c.$destroy();
          this.$$c = void 0;
        }
      });
    }
    $$g_p(attribute_name) {
      return Object.keys(this.$$p_d).find(
        (key) => this.$$p_d[key].attribute === attribute_name || !this.$$p_d[key].attribute && key.toLowerCase() === attribute_name
      ) || attribute_name;
    }
  };
}
function get_custom_element_value(prop, value, props_definition, transform) {
  var _a;
  const type = (_a = props_definition[prop]) == null ? void 0 : _a.type;
  value = type === "Boolean" && typeof value !== "boolean" ? value != null : value;
  if (!transform || !props_definition[prop]) {
    return value;
  } else if (transform === "toAttribute") {
    switch (type) {
      case "Object":
      case "Array":
        return value == null ? null : JSON.stringify(value);
      case "Boolean":
        return value ? "" : null;
      case "Number":
        return value == null ? null : value;
      default:
        return value;
    }
  } else {
    switch (type) {
      case "Object":
      case "Array":
        return value && JSON.parse(value);
      case "Boolean":
        return value;
      case "Number":
        return value != null ? +value : value;
      default:
        return value;
    }
  }
}
var SvelteComponent = class {
  constructor() {
    /**
     * ### PRIVATE API
     *
     * Do not use, may change at any time
     *
     * @type {any}
     */
    __publicField(this, "$$");
    /**
     * ### PRIVATE API
     *
     * Do not use, may change at any time
     *
     * @type {any}
     */
    __publicField(this, "$$set");
  }
  /** @returns {void} */
  $destroy() {
    destroy_component(this, 1);
    this.$destroy = noop;
  }
  /**
   * @template {Extract<keyof Events, string>} K
   * @param {K} type
   * @param {((e: Events[K]) => void) | null | undefined} callback
   * @returns {() => void}
   */
  $on(type, callback) {
    if (!is_function(callback)) {
      return noop;
    }
    const callbacks = this.$$.callbacks[type] || (this.$$.callbacks[type] = []);
    callbacks.push(callback);
    return () => {
      const index = callbacks.indexOf(callback);
      if (index !== -1)
        callbacks.splice(index, 1);
    };
  }
  /**
   * @param {Partial<Props>} props
   * @returns {void}
   */
  $set(props) {
    if (this.$$set && !is_empty(props)) {
      this.$$.skip_bound = true;
      this.$$set(props);
      this.$$.skip_bound = false;
    }
  }
};

// node_modules/svelte/src/shared/version.js
var PUBLIC_VERSION = "4";

// node_modules/svelte/src/runtime/internal/disclose-version/index.js
if (typeof window !== "undefined")
  (window.__svelte || (window.__svelte = { v: /* @__PURE__ */ new Set() })).v.add(PUBLIC_VERSION);

// src/TaskItemComponent.svelte
function add_css(target) {
  append_styles(target, "svelte-u70618", ".pomodoro-tasks-item-desc.svelte-u70618{flex:1;overflow:hidden;width:100%;pointer-events:none;cursor:pointer}");
}
function create_fragment(ctx) {
  let div;
  return {
    c() {
      div = element("div");
      attr(div, "class", "pomodoro-tasks-item-desc svelte-u70618");
    },
    m(target, anchor) {
      insert(target, div, anchor);
      ctx[3](div);
    },
    p: noop,
    i: noop,
    o: noop,
    d(detaching) {
      if (detaching) {
        detach(div);
      }
      ctx[3](null);
    }
  };
}
function instance($$self, $$props, $$invalidate) {
  let { render } = $$props;
  let { content } = $$props;
  let el;
  afterUpdate(() => {
    el.empty();
    render(content, el);
  });
  function div_binding($$value) {
    binding_callbacks[$$value ? "unshift" : "push"](() => {
      el = $$value;
      $$invalidate(0, el);
    });
  }
  $$self.$$set = ($$props2) => {
    if ("render" in $$props2)
      $$invalidate(1, render = $$props2.render);
    if ("content" in $$props2)
      $$invalidate(2, content = $$props2.content);
  };
  return [el, render, content, div_binding];
}
var TaskItemComponent = class extends SvelteComponent {
  constructor(options) {
    super();
    init(this, options, instance, create_fragment, safe_not_equal, { render: 1, content: 2 }, add_css);
  }
};
var TaskItemComponent_default = TaskItemComponent;

// src/utils.ts
var import_obsidian = require("obsidian");
var import_obsidian_daily_notes_interface = __toESM(require_main());

// src/serializer/TaskModels.ts
var _TaskRegularExpressions = class {
};
var TaskRegularExpressions = _TaskRegularExpressions;
TaskRegularExpressions.dateFormat = "YYYY-MM-DD";
TaskRegularExpressions.dateTimeFormat = "YYYY-MM-DD HH:mm";
// Matches indentation before a list marker (including > for potentially nested blockquotes or Obsidian callouts)
TaskRegularExpressions.indentationRegex = /^([\s\t>]*)/;
// Matches - * and + list markers, or numbered list markers (eg 1.)
TaskRegularExpressions.listMarkerRegex = /([-*+]|[0-9]+\.)/;
// Matches a checkbox and saves the status character inside
TaskRegularExpressions.checkboxRegex = /\[(.)\]/u;
// Matches the rest of the task after the checkbox.
TaskRegularExpressions.afterCheckboxRegex = / *(.*)/u;
// Main regex for parsing a line. It matches the following:
// - Indentation
// - List marker
// - Status character
// - Rest of task after checkbox markdown
// See Task.extractTaskComponents() for abstraction around this regular expression.
// That is private for now, but could be made public in future if needed.
TaskRegularExpressions.taskRegex = new RegExp(
  _TaskRegularExpressions.indentationRegex.source + _TaskRegularExpressions.listMarkerRegex.source + " +" + _TaskRegularExpressions.checkboxRegex.source + _TaskRegularExpressions.afterCheckboxRegex.source,
  "u"
);
// Used with the "Create or Edit Task" command to parse indentation and status if present
TaskRegularExpressions.nonTaskRegex = new RegExp(
  _TaskRegularExpressions.indentationRegex.source + _TaskRegularExpressions.listMarkerRegex.source + "? *(" + _TaskRegularExpressions.checkboxRegex.source + ")?" + _TaskRegularExpressions.afterCheckboxRegex.source,
  "u"
);
// Used with "Toggle Done" command to detect a list item that can get a checkbox added to it.
TaskRegularExpressions.listItemRegex = new RegExp(
  _TaskRegularExpressions.indentationRegex.source + _TaskRegularExpressions.listMarkerRegex.source
);
// Match on block link at end.
TaskRegularExpressions.blockLinkRegex = / \^[a-zA-Z0-9-]+$/u;
// Regex to match all hash tags, basically hash followed by anything but the characters in the negation.
// To ensure URLs are not caught it is looking of beginning of string tag and any
// tag that has a space in front of it. Any # that has a character in front
// of it will be ignored.
// EXAMPLE:
// description: '#dog #car http://www/ddd#ere #house'
// matches: #dog, #car, #house
// MAINTENANCE NOTE:
//  If hashTags is modified, please update 'Recognising Tags' in Tags.md in the docs.
TaskRegularExpressions.hashTags = /(^|\s)#[^ !@#$%^&*(),.?":{}|<>]+/g;
TaskRegularExpressions.hashTagsFromEnd = new RegExp(
  _TaskRegularExpressions.hashTags.source + "$"
);

// src/utils.ts
var import_obsidian_daily_notes_interface2 = __toESM(require_main());
function getTemplater(app) {
  return app.plugins.plugins["templater-obsidian"];
}
async function parseWithTemplater(app, tfile, templateContent, log) {
  const templater = getTemplater(app);
  if (!templater)
    return templateContent;
  const preamble = `<%* const log = ${JSON.stringify(
    log
  )}; log.begin = moment(log.begin); log.end = moment(log.end); %>`;
  return await templater.templater.parse_template(
    { target_file: tfile, run_mode: 4 },
    `${preamble}${templateContent}`
  );
}
var ensureFileExists = async (app, path) => {
  const dirs = path.replace(/\\/g, "/").split("/");
  dirs.pop();
  if (dirs.length) {
    const dir = join(...dirs);
    if (!app.vault.getAbstractFileByPath(dir)) {
      await app.vault.createFolder(dir);
    }
  }
  const file = app.vault.getAbstractFileByPath(path);
  if (file) {
    if (file instanceof import_obsidian.TFile) {
      const md = file;
      if (md.extension == "md") {
        return md;
      } else {
        throw new Error(`invalid file extension: ${md.extension}`);
      }
    } else {
      throw new Error(`invalid file path: ${path}`);
    }
  } else {
    return await app.vault.create(path, "");
  }
};
var join = (...partSegments) => {
  let parts = [];
  for (let i = 0, l = partSegments.length; i < l; i++) {
    parts = parts.concat(partSegments[i].split("/"));
  }
  const newParts = [];
  for (let i = 0, l = parts.length; i < l; i++) {
    const part = parts[i];
    if (!part || part === ".")
      continue;
    else
      newParts.push(part);
  }
  if (parts[0] === "")
    newParts.unshift("");
  return newParts.join("/");
};
var getDailyNoteFile = async () => {
  const file = (0, import_obsidian_daily_notes_interface.getDailyNote)((0, import_obsidian.moment)(), (0, import_obsidian_daily_notes_interface.getAllDailyNotes)());
  if (!file) {
    return await (0, import_obsidian_daily_notes_interface.createDailyNote)((0, import_obsidian.moment)());
  }
  return file;
};
var getWeeklyNoteFile = async () => {
  const file = (0, import_obsidian_daily_notes_interface.getWeeklyNote)((0, import_obsidian.moment)(), (0, import_obsidian_daily_notes_interface.getAllWeeklyNotes)());
  if (!file) {
    return await (0, import_obsidian_daily_notes_interface.createWeeklyNote)((0, import_obsidian.moment)());
  }
  return file;
};
var HASH_TAGS_REG_EXP = /(^|\s)#[^ !@#$%^&*(),.?":{}|<>]+/g;
function extractHashtags(description) {
  var _a, _b;
  return (_b = (_a = description.match(HASH_TAGS_REG_EXP)) == null ? void 0 : _a.map((tag) => tag.trim())) != null ? _b : [];
}
function extractTaskComponents(line) {
  const regexMatch = line.match(TaskRegularExpressions.taskRegex);
  if (regexMatch === null) {
    return null;
  }
  const indentation = regexMatch[1];
  const listMarker = regexMatch[2];
  const statusString = regexMatch[3];
  const status = statusString;
  let body = regexMatch[4].trim();
  const blockLinkMatch = body.match(TaskRegularExpressions.blockLinkRegex);
  const blockLink = blockLinkMatch !== null ? blockLinkMatch[0] : "";
  if (blockLink !== "") {
    body = body.replace(TaskRegularExpressions.blockLinkRegex, "").trim();
  }
  return { indentation, listMarker, status, body, blockLink };
}
function toInlineFieldRegex(innerFieldRegex) {
  const fieldRegex = [
    "(?:",
    /*     */
    /(?=[^\]]+\])\[/,
    // Try to match '[' if there's a ']' later in the string
    /*    */
    "|",
    /*     */
    /(?=[^)]+\))\(/,
    // Otherwise, match '(' if there's a ')' later in the string
    ")",
    / */,
    innerFieldRegex,
    / */,
    /[)\]]/,
    /(?: *,)?/,
    // Allow trailing comma, enables workaround from #1913 for rendering issue
    /$/
    // Regexes are matched from the end of the string forwards
  ].map((val) => val instanceof RegExp ? val.source : val).join("");
  return new RegExp(fieldRegex, innerFieldRegex.flags);
}

// node_modules/svelte/src/runtime/store/index.js
var subscriber_queue = [];
function readable(value, start) {
  return {
    subscribe: writable(value, start).subscribe
  };
}
function writable(value, start = noop) {
  let stop;
  const subscribers = /* @__PURE__ */ new Set();
  function set(new_value) {
    if (safe_not_equal(value, new_value)) {
      value = new_value;
      if (stop) {
        const run_queue = !subscriber_queue.length;
        for (const subscriber of subscribers) {
          subscriber[1]();
          subscriber_queue.push(subscriber, value);
        }
        if (run_queue) {
          for (let i = 0; i < subscriber_queue.length; i += 2) {
            subscriber_queue[i][0](subscriber_queue[i + 1]);
          }
          subscriber_queue.length = 0;
        }
      }
    }
  }
  function update2(fn) {
    set(fn(value));
  }
  function subscribe2(run2, invalidate = noop) {
    const subscriber = [run2, invalidate];
    subscribers.add(subscriber);
    if (subscribers.size === 1) {
      stop = start(set, update2) || noop;
    }
    run2(value);
    return () => {
      subscribers.delete(subscriber);
      if (subscribers.size === 0 && stop) {
        stop();
        stop = null;
      }
    };
  }
  return { set, update: update2, subscribe: subscribe2 };
}
function derived(stores, fn, initial_value) {
  const single = !Array.isArray(stores);
  const stores_array = single ? [stores] : stores;
  if (!stores_array.every(Boolean)) {
    throw new Error("derived() expects stores as input, got a falsy value");
  }
  const auto = fn.length < 2;
  return readable(initial_value, (set, update2) => {
    let started = false;
    const values = [];
    let pending = 0;
    let cleanup = noop;
    const sync = () => {
      if (pending) {
        return;
      }
      cleanup();
      const result = fn(single ? values[0] : values, set, update2);
      if (auto) {
        set(result);
      } else {
        cleanup = is_function(result) ? result : noop;
      }
    };
    const unsubscribers = stores_array.map(
      (store, i) => subscribe(
        store,
        (value) => {
          values[i] = value;
          pending &= ~(1 << i);
          if (started) {
            sync();
          }
        },
        () => {
          pending |= 1 << i;
        }
      )
    );
    started = true;
    sync();
    return function stop() {
      run_all(unsubscribers);
      cleanup();
      started = false;
    };
  });
}

// src/serializer/DefaultTaskSerializer.ts
var DEFAULT_SYMBOLS = {
  // NEW_TASK_FIELD_EDIT_REQUIRED
  prioritySymbols: {
    Highest: "\u{1F53A}",
    High: "\u23EB",
    Medium: "\u{1F53C}",
    Low: "\u{1F53D}",
    Lowest: "\u23EC",
    None: ""
  },
  startDateSymbol: "\u{1F6EB}",
  createdDateSymbol: "\u2795",
  scheduledDateSymbol: "\u23F3",
  dueDateSymbol: "\u{1F4C5}",
  doneDateSymbol: "\u2705",
  cancelledDateSymbol: "\u274C",
  recurrenceSymbol: "\u{1F501}",
  pomodorosSymbol: "\u{1F345}::",
  TaskFormatRegularExpressions: {
    // The following regex's end with `$` because they will be matched and
    // removed from the end until none are left.
    priorityRegex: /([🔺⏫🔼🔽⏬])$/u,
    startDateRegex: /🛫 *(\d{4}-\d{2}-\d{2})$/u,
    createdDateRegex: /➕ *(\d{4}-\d{2}-\d{2})$/u,
    scheduledDateRegex: /[⏳⌛] *(\d{4}-\d{2}-\d{2})$/u,
    dueDateRegex: /[📅📆🗓] *(\d{4}-\d{2}-\d{2})$/u,
    doneDateRegex: /✅ *(\d{4}-\d{2}-\d{2})$/u,
    cancelledDateRegex: /❌ *(\d{4}-\d{2}-\d{2})$/u,
    recurrenceRegex: /🔁 ?([a-zA-Z0-9, !]+)$/iu,
    pomodorosRegex: toInlineFieldRegex(/🍅:: *(\d* *\/? *\d*)/)
  }
};
var DefaultTaskSerializer = class {
  constructor(symbols) {
    this.symbols = symbols;
  }
  /**
   * Given the string captured in the first capture group of
   *    {@link DefaultTaskSerializerSymbols.TaskFormatRegularExpressions.priorityRegex},
   *    returns the corresponding Priority level.
   *
   * @param p String captured by priorityRegex
   * @returns Corresponding priority if parsing was successful, otherwise {@link Priority.None}
   */
  parsePriority(p) {
    const { prioritySymbols } = this.symbols;
    switch (p) {
      case prioritySymbols.Lowest:
        return "5" /* Lowest */;
      case prioritySymbols.Low:
        return "4" /* Low */;
      case prioritySymbols.Medium:
        return "2" /* Medium */;
      case prioritySymbols.High:
        return "1" /* High */;
      case prioritySymbols.Highest:
        return "0" /* Highest */;
      default:
        return "3" /* None */;
    }
  }
  /* Parse TaskDetails from the textual description of a {@link Task}
   *
   * @param line The string to parse
   *
   * @return {TaskDetails}
   */
  deserialize(line) {
    const { TaskFormatRegularExpressions } = this.symbols;
    let matched;
    let priority = "3" /* None */;
    let startDate = null;
    let scheduledDate = null;
    let dueDate = null;
    let doneDate = null;
    let cancelledDate = null;
    let createdDate = null;
    let recurrenceRule = "";
    let pomodoros = "";
    let trailingTags = "";
    const maxRuns = 20;
    let runs = 0;
    do {
      matched = false;
      const pomodorosMatch = line.match(
        TaskFormatRegularExpressions.pomodorosRegex
      );
      if (pomodorosMatch !== null) {
        pomodoros = pomodorosMatch[1];
        line = line.replace(TaskFormatRegularExpressions.pomodorosRegex, "").trim();
        matched = true;
      }
      const priorityMatch = line.match(
        TaskFormatRegularExpressions.priorityRegex
      );
      if (priorityMatch !== null) {
        priority = this.parsePriority(priorityMatch[1]);
        line = line.replace(TaskFormatRegularExpressions.priorityRegex, "").trim();
        matched = true;
      }
      const doneDateMatch = line.match(
        TaskFormatRegularExpressions.doneDateRegex
      );
      if (doneDateMatch !== null) {
        doneDate = window.moment(
          doneDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(TaskFormatRegularExpressions.doneDateRegex, "").trim();
        matched = true;
      }
      const cancelledDateMatch = line.match(
        TaskFormatRegularExpressions.cancelledDateRegex
      );
      if (cancelledDateMatch !== null) {
        cancelledDate = window.moment(
          cancelledDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(
          TaskFormatRegularExpressions.cancelledDateRegex,
          ""
        ).trim();
        matched = true;
      }
      const dueDateMatch = line.match(
        TaskFormatRegularExpressions.dueDateRegex
      );
      if (dueDateMatch !== null) {
        dueDate = window.moment(
          dueDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(TaskFormatRegularExpressions.dueDateRegex, "").trim();
        matched = true;
      }
      const scheduledDateMatch = line.match(
        TaskFormatRegularExpressions.scheduledDateRegex
      );
      if (scheduledDateMatch !== null) {
        scheduledDate = window.moment(
          scheduledDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(
          TaskFormatRegularExpressions.scheduledDateRegex,
          ""
        ).trim();
        matched = true;
      }
      const startDateMatch = line.match(
        TaskFormatRegularExpressions.startDateRegex
      );
      if (startDateMatch !== null) {
        startDate = window.moment(
          startDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(TaskFormatRegularExpressions.startDateRegex, "").trim();
        matched = true;
      }
      const createdDateMatch = line.match(
        TaskFormatRegularExpressions.createdDateRegex
      );
      if (createdDateMatch !== null) {
        createdDate = window.moment(
          createdDateMatch[1],
          TaskRegularExpressions.dateFormat
        );
        line = line.replace(TaskFormatRegularExpressions.createdDateRegex, "").trim();
        matched = true;
      }
      const recurrenceMatch = line.match(
        TaskFormatRegularExpressions.recurrenceRegex
      );
      if (recurrenceMatch !== null) {
        recurrenceRule = recurrenceMatch[1].trim();
        line = line.replace(TaskFormatRegularExpressions.recurrenceRegex, "").trim();
        matched = true;
      }
      const tagsMatch = line.match(TaskRegularExpressions.hashTagsFromEnd);
      if (tagsMatch != null) {
        line = line.replace(TaskRegularExpressions.hashTagsFromEnd, "").trim();
        matched = true;
        const tagName = tagsMatch[0].trim();
        trailingTags = trailingTags.length > 0 ? [tagName, trailingTags].join(" ") : tagName;
      }
      runs++;
    } while (matched && runs <= maxRuns);
    if (trailingTags.length > 0)
      line += " " + trailingTags;
    return {
      description: line,
      priority,
      startDate,
      createdDate,
      scheduledDate,
      dueDate,
      doneDate,
      cancelledDate,
      recurrenceRule,
      pomodoros,
      tags: extractHashtags(line)
    };
  }
};

// src/serializer/DataviewTaskSerializer.ts
var DATAVIEW_SYMBOLS = {
  // NEW_TASK_FIELD_EDIT_REQUIRED
  prioritySymbols: {
    Highest: "priority:: highest",
    High: "priority:: high",
    Medium: "priority:: medium",
    Low: "priority:: low",
    Lowest: "priority:: lowest",
    None: ""
  },
  startDateSymbol: "start::",
  createdDateSymbol: "created::",
  scheduledDateSymbol: "scheduled::",
  dueDateSymbol: "due::",
  doneDateSymbol: "completion::",
  cancelledDateSymbol: "cancelled::",
  recurrenceSymbol: "repeat::",
  pomodorosSymbol: "\u{1F345}::",
  TaskFormatRegularExpressions: {
    priorityRegex: toInlineFieldRegex(
      /priority:: *(highest|high|medium|low|lowest)/
    ),
    startDateRegex: toInlineFieldRegex(/start:: *(\d{4}-\d{2}-\d{2})/),
    createdDateRegex: toInlineFieldRegex(/created:: *(\d{4}-\d{2}-\d{2})/),
    scheduledDateRegex: toInlineFieldRegex(
      /scheduled:: *(\d{4}-\d{2}-\d{2})/
    ),
    dueDateRegex: toInlineFieldRegex(/due:: *(\d{4}-\d{2}-\d{2})/),
    doneDateRegex: toInlineFieldRegex(/completion:: *(\d{4}-\d{2}-\d{2})/),
    cancelledDateRegex: toInlineFieldRegex(
      /cancelled:: *(\d{4}-\d{2}-\d{2})/
    ),
    recurrenceRegex: toInlineFieldRegex(/repeat:: *([a-zA-Z0-9, !]+)/),
    pomodorosRegex: toInlineFieldRegex(/🍅:: *(\d* *\/? *\d*)/)
  }
};
var DataviewTaskSerializer = class extends DefaultTaskSerializer {
  constructor() {
    super(DATAVIEW_SYMBOLS);
  }
  parsePriority(p) {
    switch (p) {
      case "highest":
        return "0" /* Highest */;
      case "high":
        return "1" /* High */;
      case "medium":
        return "2" /* Medium */;
      case "low":
        return "4" /* Low */;
      case "lowest":
        return "5" /* Lowest */;
      default:
        return "3" /* None */;
    }
  }
};

// src/serializer/index.ts
var POMODORO_REGEX = new RegExp(
  "(?:(?=[^\\]]+\\])\\[|(?=[^)]+\\))\\() *\u{1F345}:: *(\\d* *\\/? *\\d*) *[)\\]](?: *,)?"
);
var DESERIALIZERS = {
  TASKS: new DefaultTaskSerializer(DEFAULT_SYMBOLS),
  DATAVIEW: new DataviewTaskSerializer()
};

// src/Tasks.ts
var Tasks = class {
  constructor(plugin) {
    this.unsubscribers = [];
    this.state = {
      list: []
    };
    this.plugin = plugin;
    this._store = writable(this.state);
    this.unsubscribers.push(
      this._store.subscribe((state) => {
        this.state = state;
      })
    );
    this.unsubscribers.push(
      derived(this.plugin.tracker, ($tracker) => {
        var _a;
        return (_a = $tracker.file) == null ? void 0 : _a.path;
      }).subscribe(() => {
        var _a;
        let file = (_a = this.plugin.tracker) == null ? void 0 : _a.file;
        if (file) {
          this.loadFileTasks(file);
        } else {
          this.clearTasks();
        }
      })
    );
    this.subscribe = this._store.subscribe;
    this.plugin.registerEvent(
      plugin.app.metadataCache.on(
        "changed",
        (file, content, cache) => {
          var _a, _b;
          if (file.extension === "md" && file == this.plugin.tracker.file) {
            let tasks = resolveTasks(
              this.plugin.getSettings().taskFormat,
              file,
              content,
              cache
            );
            this._store.update((state) => {
              state.list = tasks;
              return state;
            });
            if ((_b = (_a = this.plugin.tracker) == null ? void 0 : _a.task) == null ? void 0 : _b.blockLink) {
              let task = tasks.find(
                (item) => {
                  var _a2, _b2;
                  return item.blockLink && item.blockLink === ((_b2 = (_a2 = this.plugin.tracker) == null ? void 0 : _a2.task) == null ? void 0 : _b2.blockLink);
                }
              );
              if (task) {
                this.plugin.tracker.sync(task);
              }
            }
          }
        }
      )
    );
  }
  static getDeserializer(format) {
    return DESERIALIZERS[format];
  }
  loadFileTasks(file) {
    if (file.extension == "md") {
      this.plugin.app.vault.cachedRead(file).then((c) => {
        let tasks = resolveTasks(
          this.plugin.getSettings().taskFormat,
          file,
          c,
          this.plugin.app.metadataCache.getFileCache(file)
        );
        this._store.update(() => ({
          list: tasks
        }));
      });
    } else {
      this._store.update(() => ({
        file,
        list: []
      }));
    }
  }
  clearTasks() {
    this._store.update(() => ({
      list: []
    }));
  }
  destroy() {
    for (let unsub of this.unsubscribers) {
      unsub();
    }
  }
};
function resolveTasks(format, file, content, metadata) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  if (!content || !metadata) {
    return [];
  }
  let cache = {};
  const lines = content.split("\n");
  for (let rawElement of metadata.listItems || []) {
    if (rawElement.task) {
      let lineNr = rawElement.position.start.line;
      let line = lines[lineNr];
      const components = extractTaskComponents(line);
      if (!components) {
        continue;
      }
      let detail = DESERIALIZERS[format].deserialize(components.body);
      let [actual, expected] = detail.pomodoros.split("/");
      const dateformat = "YYYY-MM-DD";
      let item = {
        text: line,
        path: file.path,
        fileName: file.name,
        name: detail.description,
        status: components.status,
        blockLink: components.blockLink,
        checked: rawElement.task != "" && rawElement.task != " ",
        description: detail.description,
        done: (_b = (_a = detail.doneDate) == null ? void 0 : _a.format(dateformat)) != null ? _b : "",
        due: (_d = (_c = detail.dueDate) == null ? void 0 : _c.format(dateformat)) != null ? _d : "",
        created: (_f = (_e = detail.createdDate) == null ? void 0 : _e.format(dateformat)) != null ? _f : "",
        cancelled: (_h = (_g = detail.cancelledDate) == null ? void 0 : _g.format(dateformat)) != null ? _h : "",
        scheduled: (_j = (_i = detail.scheduledDate) == null ? void 0 : _i.format(dateformat)) != null ? _j : "",
        start: (_l = (_k = detail.startDate) == null ? void 0 : _k.format(dateformat)) != null ? _l : "",
        priority: detail.priority,
        recurrence: detail.recurrenceRule,
        expected: expected ? parseInt(expected) : 0,
        actual: actual === "" ? 0 : parseInt(actual),
        tags: detail.tags,
        line: lineNr
      };
      cache[lineNr] = item;
    }
  }
  return Object.values(cache);
}

// src/Settings.ts
var import_obsidian2 = require("obsidian");
var _PomodoroSettings = class extends import_obsidian2.PluginSettingTab {
  constructor(plugin, settings2) {
    super(plugin.app, plugin);
    this.updateSettings = (newSettings, refreshUI = false) => {
      _PomodoroSettings.settings.update((settings2) => {
        this._settings = { ...settings2, ...newSettings };
        if (refreshUI) {
          this.display();
        }
        return this._settings;
      });
    };
    this.plugin = plugin;
    this._settings = { ..._PomodoroSettings.DEFAULT_SETTINGS, ...settings2 };
    _PomodoroSettings.settings.set(this._settings);
    this.unsubscribe = _PomodoroSettings.settings.subscribe((settings3) => {
      var _a;
      this.plugin.saveData(settings3);
      this._settings = settings3;
      (_a = this.plugin.timer) == null ? void 0 : _a.setupTimer();
    });
  }
  getSettings() {
    return this._settings;
  }
  unload() {
    this.unsubscribe();
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    new import_obsidian2.Setting(containerEl).setName("Enable Status Bar Timer").addToggle((toggle) => {
      toggle.setValue(this._settings.useStatusBarTimer);
      toggle.onChange((value) => {
        this.updateSettings({ useStatusBarTimer: value });
      });
    });
    new import_obsidian2.Setting(containerEl).setName("Low Animation FPS").setDesc("If you encounter high CPU usage, you can enable this option to lower the animation FPS to save CPU resources").addToggle((toggle) => {
      toggle.setValue(this._settings.lowFps);
      toggle.onChange((value) => {
        this.updateSettings({ lowFps: value });
      });
    });
    new import_obsidian2.Setting(containerEl).setHeading().setName("Notification");
    new import_obsidian2.Setting(containerEl).setName("Use System Notification").addToggle((toggle) => {
      toggle.setValue(this._settings.useSystemNotification);
      toggle.onChange((value) => {
        this.updateSettings({ useSystemNotification: value });
      });
    });
    new import_obsidian2.Setting(containerEl).setName("Sound Notification").addToggle((toggle) => {
      toggle.setValue(this._settings.notificationSound);
      toggle.onChange((value) => {
        this.updateSettings({ notificationSound: value }, true);
      });
    });
    if (this._settings.notificationSound) {
      new import_obsidian2.Setting(containerEl).setName("Custom Notification Audio").addText((text2) => {
        text2.inputEl.style.width = "100%";
        text2.setPlaceholder("path/to/sound.mp3");
        text2.setValue(this._settings.customSound);
        text2.onChange((value) => {
          this.updateSettings({ customSound: value });
        });
      }).addExtraButton((button) => {
        button.setIcon("play");
        button.setTooltip("play");
        button.onClick(() => {
          var _a;
          (_a = this.plugin.timer) == null ? void 0 : _a.playAudio();
        });
      });
    }
    new import_obsidian2.Setting(containerEl).setHeading().setName("Task");
    new import_obsidian2.Setting(containerEl).setName("Enable Task Tracking").setDesc(
      "Important: Enabling this feature will automatically add a block ID when activating a task, unless a block ID is already present."
    ).addToggle((toggle) => {
      toggle.setValue(this._settings.enableTaskTracking);
      toggle.onChange((value) => {
        this.updateSettings({ enableTaskTracking: value });
      });
    });
    new import_obsidian2.Setting(containerEl).setName("Show Task Progress Background").addToggle((toggle) => {
      toggle.setValue(this._settings.showTaskProgress);
      toggle.onChange((value) => {
        this.updateSettings({ showTaskProgress: value });
      });
    });
    new import_obsidian2.Setting(containerEl).setName("Task Format").addDropdown((dropdown) => {
      dropdown.selectEl.style.width = "160px";
      dropdown.addOptions({
        TASKS: "Tasks Emoji Format",
        DATAVIEW: "Dataview"
      });
      dropdown.setValue(this._settings.taskFormat);
      dropdown.onChange((value) => {
        this.updateSettings(
          { taskFormat: value },
          true
        );
      });
    });
    new import_obsidian2.Setting(containerEl).setHeading().setName("Log");
    new import_obsidian2.Setting(containerEl).setName("Log File").addDropdown((dropdown) => {
      dropdown.selectEl.style.width = "160px";
      dropdown.addOptions({ NONE: "None" });
      if ((0, import_obsidian_daily_notes_interface2.appHasDailyNotesPluginLoaded)()) {
        dropdown.addOptions({ DAILY: "Daily note" });
      }
      if ((0, import_obsidian_daily_notes_interface2.appHasWeeklyNotesPluginLoaded)()) {
        dropdown.addOptions({ WEEKLY: "Weekly note" });
      }
      dropdown.addOptions({ FILE: "File" });
      dropdown.setValue(this._settings.logFile);
      dropdown.onChange((value) => {
        this.updateSettings({ logFile: value }, true);
      });
    });
    if (this._settings.logFile != "NONE") {
      if (this._settings.logFile === "FILE") {
        new import_obsidian2.Setting(containerEl).setName("Log file path").setDesc("The file to log pomodoro sessions to").addText((text2) => {
          text2.inputEl.style.width = "300px";
          text2.setValue(this._settings.logPath);
          text2.onChange((value) => {
            this.updateSettings({ logPath: value });
          });
        });
      }
      new import_obsidian2.Setting(containerEl).setName("Log Level").addDropdown((dropdown) => {
        dropdown.selectEl.style.width = "160px";
        dropdown.addOptions({
          ALL: "All",
          WORK: "Work",
          BREAK: "Break"
        });
        dropdown.setValue(this._settings.logLevel);
        dropdown.onChange((value) => {
          this.updateSettings({ logLevel: value });
        });
      });
      const hasTemplater = !!getTemplater(this.app);
      let example = "";
      if (this._settings.logFormat == "SIMPLE") {
        example = `**WORK(25m)**: from ${(0, import_obsidian2.moment)().subtract(25, "minutes").format("HH:mm")} - ${(0, import_obsidian2.moment)().format("HH:mm")}`;
      }
      if (this._settings.logFormat == "VERBOSE") {
        example = `- \u{1F345} (pomodoro::WORK) (duration:: 25m) (begin:: ${(0, import_obsidian2.moment)().subtract(25, "minutes").format("YYYY-MM-DD HH:mm")}) - (end:: ${(0, import_obsidian2.moment)().format(
          "YYYY-MM-DD HH:mm"
        )})`;
      }
      new import_obsidian2.Setting(containerEl).setName("Log Format").setDesc(example).addDropdown((dropdown) => {
        dropdown.selectEl.style.width = "160px";
        dropdown.addOptions({
          SIMPLE: "Simple",
          VERBOSE: "Verbose",
          CUSTOM: "Custom"
        });
        dropdown.setValue(this._settings.logFormat);
        dropdown.onChange((value) => {
          this.updateSettings(
            { logFormat: value },
            true
          );
        });
      });
      if (this._settings.logFormat == "CUSTOM") {
        const logTemplate = new import_obsidian2.Setting(containerEl).setName(
          "Log template"
        );
        if (hasTemplater) {
          logTemplate.addTextArea((text2) => {
            text2.inputEl.style.width = "100%";
            text2.inputEl.style.resize = "vertical";
            text2.setPlaceholder("<% templater script goes here %>");
            text2.setValue(this._settings.logTemplate);
            text2.onChange((value) => {
              this.updateSettings({ logTemplate: value });
            });
          });
        } else {
          logTemplate.setDesc(
            createFragment((fragment) => {
              const text1 = document.createElement("span");
              text1.setText("Requires ");
              text1.style.color = "var(--text-error)";
              const a = document.createElement("a");
              a.setText("Templater");
              a.href = "obsidian://show-plugin?id=templater-obsidian";
              const text2 = document.createElement("span");
              text2.setText(
                " plugin to be enabled, then click the refresh button"
              );
              text2.style.color = "var(--text-error)";
              fragment.append(text1, a, text2);
            })
          ).addButton((button) => {
            button.setIcon("refresh-ccw");
            button.onClick(() => {
              this.display();
            });
          });
        }
      }
    }
    new import_obsidian2.Setting(containerEl).addButton((button) => {
      button.setButtonText("Restore Settings");
      button.onClick(() => {
        this.updateSettings(_PomodoroSettings.DEFAULT_SETTINGS, true);
      });
    });
  }
};
var PomodoroSettings = _PomodoroSettings;
PomodoroSettings.DEFAULT_SETTINGS = {
  workLen: 25,
  breakLen: 5,
  autostart: false,
  continueAfterZero: false,
  useStatusBarTimer: false,
  notificationSound: true,
  customSound: "",
  showTaskProgress: true,
  enableTaskTracking: false,
  logFile: "NONE",
  logFocused: false,
  logPath: "",
  logLevel: "ALL",
  logTemplate: "",
  logFormat: "VERBOSE",
  useSystemNotification: false,
  taskFormat: "TASKS",
  lowFps: false
};
PomodoroSettings.settings = writable(
  _PomodoroSettings.DEFAULT_SETTINGS
);

// src/stores.ts
var settings = PomodoroSettings.settings;

// src/TasksComponent.svelte
var import_obsidian3 = require("obsidian");
function add_css2(target) {
  append_styles(target, "svelte-1ipipwe", ".pomodoro-tasks-wrapper.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{width:100%;border:1px solid var(--background-modifier-border);border-radius:5px}.pomodoro-tasks-header-title.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{width:100%;background-color:var(--background-modifier-active-hover);padding:0.5rem 1rem;font-size:1rem;font-weight:bold;display:flex;justify-content:space-between;align-items:flex-end}.pomodoro-tasks-header-title.svelte-1ipipwe .pomodoro-tasks-file-name.svelte-1ipipwe.svelte-1ipipwe{flex:1;text-wrap:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:5px}.pomodoro-tasks-file-name.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{cursor:pointer}.pomodoro-tasks-header-title.svelte-1ipipwe .pomodoro-tasks-count.svelte-1ipipwe.svelte-1ipipwe{width:50px}.pomodoro-tasks-list.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe,.pomodoro-tasks-active.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{border-top:1px solid var(--background-modifier-border);width:100%}.pomodoro-tasks-item.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{display:flex;flex-direction:column;width:100%;padding:0.5rem 1rem;display:flex}.pomodoro-tasks-list.svelte-1ipipwe .pomodoro-tasks-item.svelte-1ipipwe.svelte-1ipipwe{cursor:pointer}.pomodoro-tasks-toolbar.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{width:100%}.pomodoro-tasks-count.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{color:var(--text-faint);font-size:0.8rem;text-wrap:nowrap}.pomodoro-tasks-filters.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{padding:0.5rem 1rem}.pomodoro-tasks-text-filter.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{border-top:1px solid var(--background-modifier-border);padding:0.5rem 0rem}.pomodoro-tasks-wrapper.svelte-1ipipwe input.svelte-1ipipwe.svelte-1ipipwe{width:100%;font-size:0.8rem;border:none;border-radius:0;background:transparent}.pomodoro-tasks-wrapper.svelte-1ipipwe input.svelte-1ipipwe.svelte-1ipipwe:active{border:none;box-shadow:none}.pomodoro-tasks-wrapper.svelte-1ipipwe input.svelte-1ipipwe.svelte-1ipipwe:focus{border:none;box-shadow:none}.pomodoro-tasks-text-filter.svelte-1ipipwe input.svelte-1ipipwe.svelte-1ipipwe{height:0.8rem}.pomodoro-tasks-filter.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{font-size:0.8rem;padding:1px 7px;border-radius:10px;cursor:pointer;color:var(--text-muted)}.pomodoro-tasks-name.svelte-1ipipwe svg.svelte-1ipipwe.svelte-1ipipwe{margin-right:5px}.pomodoro-tasks-name.svelte-1ipipwe svg.svelte-1ipipwe.svelte-1ipipwe{color:var(--color-blue)}.pomodoro-tasks-checked.svelte-1ipipwe .pomodoro-tasks-name.svelte-1ipipwe svg.svelte-1ipipwe{color:var(--color-green)}.pomodoro-tasks-name.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{width:100%;display:flex;align-items:baseline}.filter-active.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{background-color:var(--interactive-accent);color:var(--text-on-accent-inverted)}.pomodoro-tasks-item.svelte-1ipipwe+.pomodoro-tasks-item.svelte-1ipipwe.svelte-1ipipwe{border-top:1px solid var(--background-modifier-border)}.pomodoro-tasks-checked.svelte-1ipipwe .pomodoro-tasks-name.svelte-1ipipwe.svelte-1ipipwe{text-decoration:line-through;color:var(--text-muted)}.pomodoro-tasks-pin.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{cursor:pointer;padding-right:3px}.pomodoro-tasks-remove.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{cursor:pointer}.pomodoro-tasks-progress.svelte-1ipipwe.svelte-1ipipwe.svelte-1ipipwe{font-size:0.7rem;color:var(--text-muted);text-align:end;text-wrap:nowrap;overflow:hidden}");
}
function get_each_context(ctx, list, i) {
  const child_ctx = ctx.slice();
  child_ctx[23] = list[i];
  return child_ctx;
}
function create_if_block(ctx) {
  let div2;
  let div1;
  let div0;
  let span0;
  let t0;
  let span1;
  let t1_value = (
    /*$tracker*/
    ctx[6].file.name + ""
  );
  let t1;
  let t2;
  let span2;
  let t3_value = (
    /*filtered*/
    ctx[5].length + ""
  );
  let t3;
  let t4;
  let t5;
  let t6;
  let current;
  let mounted;
  let dispose;
  function select_block_type(ctx2, dirty) {
    if (!/*$tracker*/
    ctx2[6].pinned)
      return create_if_block_5;
    return create_else_block_1;
  }
  let current_block_type = select_block_type(ctx, -1);
  let if_block0 = current_block_type(ctx);
  let if_block1 = (
    /*$tasks*/
    ctx[4].list.length > 0 && create_if_block_3(ctx)
  );
  let if_block2 = (
    /*filtered*/
    ctx[5].length > 0 && create_if_block_1(ctx)
  );
  return {
    c() {
      div2 = element("div");
      div1 = element("div");
      div0 = element("div");
      span0 = element("span");
      if_block0.c();
      t0 = space();
      span1 = element("span");
      t1 = text(t1_value);
      t2 = space();
      span2 = element("span");
      t3 = text(t3_value);
      t4 = text(" tasks");
      t5 = space();
      if (if_block1)
        if_block1.c();
      t6 = space();
      if (if_block2)
        if_block2.c();
      attr(span0, "class", "pomodoro-tasks-pin svelte-1ipipwe");
      attr(span1, "class", "pomodoro-tasks-file-name svelte-1ipipwe");
      attr(span2, "class", "pomodoro-tasks-count svelte-1ipipwe");
      attr(div0, "class", "pomodoro-tasks-header-title svelte-1ipipwe");
      attr(div1, "class", "pomodoro-tasks-header");
      attr(div2, "class", "pomodoro-tasks-wrapper svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, div2, anchor);
      append(div2, div1);
      append(div1, div0);
      append(div0, span0);
      if_block0.m(span0, null);
      append(div0, t0);
      append(div0, span1);
      append(span1, t1);
      append(div0, t2);
      append(div0, span2);
      append(span2, t3);
      append(span2, t4);
      append(div1, t5);
      if (if_block1)
        if_block1.m(div1, null);
      append(div2, t6);
      if (if_block2)
        if_block2.m(div2, null);
      current = true;
      if (!mounted) {
        dispose = [
          listen(
            span0,
            "click",
            /*togglePinned*/
            ctx[9]
          ),
          listen(
            span1,
            "click",
            /*openFile*/
            ctx[14]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, dirty) {
      if (current_block_type !== (current_block_type = select_block_type(ctx2, dirty))) {
        if_block0.d(1);
        if_block0 = current_block_type(ctx2);
        if (if_block0) {
          if_block0.c();
          if_block0.m(span0, null);
        }
      }
      if ((!current || dirty & /*$tracker*/
      64) && t1_value !== (t1_value = /*$tracker*/
      ctx2[6].file.name + ""))
        set_data(t1, t1_value);
      if ((!current || dirty & /*filtered*/
      32) && t3_value !== (t3_value = /*filtered*/
      ctx2[5].length + ""))
        set_data(t3, t3_value);
      if (
        /*$tasks*/
        ctx2[4].list.length > 0
      ) {
        if (if_block1) {
          if_block1.p(ctx2, dirty);
        } else {
          if_block1 = create_if_block_3(ctx2);
          if_block1.c();
          if_block1.m(div1, null);
        }
      } else if (if_block1) {
        if_block1.d(1);
        if_block1 = null;
      }
      if (
        /*filtered*/
        ctx2[5].length > 0
      ) {
        if (if_block2) {
          if_block2.p(ctx2, dirty);
          if (dirty & /*filtered*/
          32) {
            transition_in(if_block2, 1);
          }
        } else {
          if_block2 = create_if_block_1(ctx2);
          if_block2.c();
          transition_in(if_block2, 1);
          if_block2.m(div2, null);
        }
      } else if (if_block2) {
        group_outros();
        transition_out(if_block2, 1, 1, () => {
          if_block2 = null;
        });
        check_outros();
      }
    },
    i(local) {
      if (current)
        return;
      transition_in(if_block2);
      current = true;
    },
    o(local) {
      transition_out(if_block2);
      current = false;
    },
    d(detaching) {
      if (detaching) {
        detach(div2);
      }
      if_block0.d();
      if (if_block1)
        if_block1.d();
      if (if_block2)
        if_block2.d();
      mounted = false;
      run_all(dispose);
    }
  };
}
function create_else_block_1(ctx) {
  let svg;
  let line0;
  let line1;
  let path0;
  let path1;
  return {
    c() {
      svg = svg_element("svg");
      line0 = svg_element("line");
      line1 = svg_element("line");
      path0 = svg_element("path");
      path1 = svg_element("path");
      attr(line0, "x1", "2");
      attr(line0, "x2", "22");
      attr(line0, "y1", "2");
      attr(line0, "y2", "22");
      attr(line1, "x1", "12");
      attr(line1, "x2", "12");
      attr(line1, "y1", "17");
      attr(line1, "y2", "22");
      attr(path0, "d", "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h12");
      attr(path1, "d", "M15 9.34V6h1a2 2 0 0 0 0-4H7.89");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "12");
      attr(svg, "height", "12");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-pin-off");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, line0);
      append(svg, line1);
      append(svg, path0);
      append(svg, path1);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_if_block_5(ctx) {
  let svg;
  let line;
  let path;
  return {
    c() {
      svg = svg_element("svg");
      line = svg_element("line");
      path = svg_element("path");
      attr(line, "x1", "12");
      attr(line, "x2", "12");
      attr(line, "y1", "17");
      attr(line, "y2", "22");
      attr(path, "d", "M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "12");
      attr(svg, "height", "12");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-pin");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, line);
      append(svg, path);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_if_block_3(ctx) {
  let div0;
  let t0;
  let div2;
  let div1;
  let span0;
  let t1;
  let span0_class_value;
  let t2;
  let span1;
  let t3;
  let span1_class_value;
  let t4;
  let span2;
  let t5;
  let span2_class_value;
  let t6;
  let div3;
  let input;
  let mounted;
  let dispose;
  let if_block = (
    /*$tracker*/
    ctx[6].task && create_if_block_4(ctx)
  );
  return {
    c() {
      div0 = element("div");
      if (if_block)
        if_block.c();
      t0 = space();
      div2 = element("div");
      div1 = element("div");
      span0 = element("span");
      t1 = text("All");
      t2 = space();
      span1 = element("span");
      t3 = text("Todo");
      t4 = space();
      span2 = element("span");
      t5 = text("Completed");
      t6 = space();
      div3 = element("div");
      input = element("input");
      attr(div0, "class", "pomodoro-tasks-active svelte-1ipipwe");
      attr(span0, "class", span0_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx[2] === "" ? "filter-active" : "") + " svelte-1ipipwe");
      attr(span1, "class", span1_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx[2] === "todo" ? "filter-active" : "") + " svelte-1ipipwe");
      attr(span2, "class", span2_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx[2] === "completed" ? "filter-active" : "") + " svelte-1ipipwe");
      attr(div1, "class", "pomodoro-tasks-filters svelte-1ipipwe");
      attr(div2, "class", "pomodoro-tasks-toolbar svelte-1ipipwe");
      attr(input, "type", "text");
      attr(input, "placeholder", "Search...");
      attr(input, "class", "svelte-1ipipwe");
      attr(div3, "class", "pomodoro-tasks-text-filter svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, div0, anchor);
      if (if_block)
        if_block.m(div0, null);
      insert(target, t0, anchor);
      insert(target, div2, anchor);
      append(div2, div1);
      append(div1, span0);
      append(span0, t1);
      append(div1, t2);
      append(div1, span1);
      append(span1, t3);
      append(div1, t4);
      append(div1, span2);
      append(span2, t5);
      insert(target, t6, anchor);
      insert(target, div3, anchor);
      append(div3, input);
      set_input_value(
        input,
        /*query*/
        ctx[3]
      );
      if (!mounted) {
        dispose = [
          listen(
            span0,
            "click",
            /*click_handler*/
            ctx[17]
          ),
          listen(
            span1,
            "click",
            /*click_handler_1*/
            ctx[18]
          ),
          listen(
            span2,
            "click",
            /*click_handler_2*/
            ctx[19]
          ),
          listen(
            input,
            "input",
            /*input_input_handler*/
            ctx[20]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, dirty) {
      if (
        /*$tracker*/
        ctx2[6].task
      ) {
        if (if_block) {
          if_block.p(ctx2, dirty);
        } else {
          if_block = create_if_block_4(ctx2);
          if_block.c();
          if_block.m(div0, null);
        }
      } else if (if_block) {
        if_block.d(1);
        if_block = null;
      }
      if (dirty & /*status*/
      4 && span0_class_value !== (span0_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx2[2] === "" ? "filter-active" : "") + " svelte-1ipipwe")) {
        attr(span0, "class", span0_class_value);
      }
      if (dirty & /*status*/
      4 && span1_class_value !== (span1_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx2[2] === "todo" ? "filter-active" : "") + " svelte-1ipipwe")) {
        attr(span1, "class", span1_class_value);
      }
      if (dirty & /*status*/
      4 && span2_class_value !== (span2_class_value = "pomodoro-tasks-filter " + /*status*/
      (ctx2[2] === "completed" ? "filter-active" : "") + " svelte-1ipipwe")) {
        attr(span2, "class", span2_class_value);
      }
      if (dirty & /*query*/
      8 && input.value !== /*query*/
      ctx2[3]) {
        set_input_value(
          input,
          /*query*/
          ctx2[3]
        );
      }
    },
    d(detaching) {
      if (detaching) {
        detach(div0);
        detach(t0);
        detach(div2);
        detach(t6);
        detach(div3);
      }
      if (if_block)
        if_block.d();
      mounted = false;
      run_all(dispose);
    }
  };
}
function create_if_block_4(ctx) {
  let div1;
  let div0;
  let input;
  let input_value_value;
  let t;
  let span;
  let mounted;
  let dispose;
  return {
    c() {
      var _a;
      div1 = element("div");
      div0 = element("div");
      input = element("input");
      t = space();
      span = element("span");
      span.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x svelte-1ipipwe"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`;
      attr(input, "type", "text");
      input.value = input_value_value = /*$tracker*/
      (_a = ctx[6].task) == null ? void 0 : _a.name;
      attr(input, "class", "svelte-1ipipwe");
      attr(span, "class", "pomodoro-tasks-remove svelte-1ipipwe");
      attr(div0, "class", "pomodoro-tasks-name svelte-1ipipwe");
      attr(div1, "class", "pomodoro-tasks-item svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, div1, anchor);
      append(div1, div0);
      append(div0, input);
      append(div0, t);
      append(div0, span);
      if (!mounted) {
        dispose = [
          listen(
            input,
            "input",
            /*changeTaskName*/
            ctx[10]
          ),
          listen(
            span,
            "click",
            /*removeTask*/
            ctx[11]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, dirty) {
      var _a;
      if (dirty & /*$tracker*/
      64 && input_value_value !== (input_value_value = /*$tracker*/
      (_a = ctx2[6].task) == null ? void 0 : _a.name) && input.value !== input_value_value) {
        input.value = input_value_value;
      }
    },
    d(detaching) {
      if (detaching) {
        detach(div1);
      }
      mounted = false;
      run_all(dispose);
    }
  };
}
function create_if_block_1(ctx) {
  let div;
  let current;
  let each_value = ensure_array_like(
    /*filtered*/
    ctx[5]
  );
  let each_blocks = [];
  for (let i = 0; i < each_value.length; i += 1) {
    each_blocks[i] = create_each_block(get_each_context(ctx, each_value, i));
  }
  const out = (i) => transition_out(each_blocks[i], 1, 1, () => {
    each_blocks[i] = null;
  });
  return {
    c() {
      div = element("div");
      for (let i = 0; i < each_blocks.length; i += 1) {
        each_blocks[i].c();
      }
      attr(div, "class", "pomodoro-tasks-list svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, div, anchor);
      for (let i = 0; i < each_blocks.length; i += 1) {
        if (each_blocks[i]) {
          each_blocks[i].m(div, null);
        }
      }
      current = true;
    },
    p(ctx2, dirty) {
      if (dirty & /*progress, filtered, activeTask, showTaskMenu, progressText, r*/
      45472) {
        each_value = ensure_array_like(
          /*filtered*/
          ctx2[5]
        );
        let i;
        for (i = 0; i < each_value.length; i += 1) {
          const child_ctx = get_each_context(ctx2, each_value, i);
          if (each_blocks[i]) {
            each_blocks[i].p(child_ctx, dirty);
            transition_in(each_blocks[i], 1);
          } else {
            each_blocks[i] = create_each_block(child_ctx);
            each_blocks[i].c();
            transition_in(each_blocks[i], 1);
            each_blocks[i].m(div, null);
          }
        }
        group_outros();
        for (i = each_value.length; i < each_blocks.length; i += 1) {
          out(i);
        }
        check_outros();
      }
    },
    i(local) {
      if (current)
        return;
      for (let i = 0; i < each_value.length; i += 1) {
        transition_in(each_blocks[i]);
      }
      current = true;
    },
    o(local) {
      each_blocks = each_blocks.filter(Boolean);
      for (let i = 0; i < each_blocks.length; i += 1) {
        transition_out(each_blocks[i]);
      }
      current = false;
    },
    d(detaching) {
      if (detaching) {
        detach(div);
      }
      destroy_each(each_blocks, detaching);
    }
  };
}
function create_else_block(ctx) {
  let svg;
  let circle;
  return {
    c() {
      svg = svg_element("svg");
      circle = svg_element("circle");
      attr(circle, "cx", "12");
      attr(circle, "cy", "12");
      attr(circle, "r", "10");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "12");
      attr(svg, "height", "12");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-circle svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, circle);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_if_block_2(ctx) {
  let svg;
  let path;
  return {
    c() {
      svg = svg_element("svg");
      path = svg_element("path");
      attr(path, "d", "M20 6 9 17l-5-5");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "12");
      attr(svg, "height", "12");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-check svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, path);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_each_block(ctx) {
  let div2;
  let div0;
  let t0;
  let taskitemcomponent;
  let t1;
  let div1;
  let t2_value = (
    /*progressText*/
    ctx[13](
      /*item*/
      ctx[23]
    ) + ""
  );
  let t2;
  let t3;
  let div2_class_value;
  let current;
  let mounted;
  let dispose;
  function select_block_type_1(ctx2, dirty) {
    if (
      /*item*/
      ctx2[23].checked
    )
      return create_if_block_2;
    return create_else_block;
  }
  let current_block_type = select_block_type_1(ctx, -1);
  let if_block = current_block_type(ctx);
  taskitemcomponent = new TaskItemComponent_default({
    props: {
      render: (
        /*r*/
        ctx[7]
      ),
      content: (
        /*item*/
        ctx[23].description
      )
    }
  });
  function click_handler_3() {
    return (
      /*click_handler_3*/
      ctx[21](
        /*item*/
        ctx[23]
      )
    );
  }
  return {
    c() {
      div2 = element("div");
      div0 = element("div");
      if_block.c();
      t0 = space();
      create_component(taskitemcomponent.$$.fragment);
      t1 = space();
      div1 = element("div");
      t2 = text(t2_value);
      t3 = space();
      attr(div0, "class", "pomodoro-tasks-name svelte-1ipipwe");
      attr(div1, "class", "pomodoro-tasks-progress svelte-1ipipwe");
      set_style(div2, "background", "linear-gradient(to right, rgba(var(--color-green-rgb),0.25) " + /*progress*/
      ctx[12](
        /*item*/
        ctx[23]
      ) + "%, transparent 0%)");
      attr(div2, "class", div2_class_value = "pomodoro-tasks-item " + /*item*/
      (ctx[23].checked ? "pomodoro-tasks-checked" : "") + " svelte-1ipipwe");
    },
    m(target, anchor) {
      insert(target, div2, anchor);
      append(div2, div0);
      if_block.m(div0, null);
      append(div0, t0);
      mount_component(taskitemcomponent, div0, null);
      append(div2, t1);
      append(div2, div1);
      append(div1, t2);
      append(div2, t3);
      current = true;
      if (!mounted) {
        dispose = [
          listen(div2, "click", click_handler_3),
          listen(div2, "contextmenu", function() {
            if (is_function(
              /*showTaskMenu*/
              ctx[15](
                /*item*/
                ctx[23]
              )
            ))
              ctx[15](
                /*item*/
                ctx[23]
              ).apply(this, arguments);
          })
        ];
        mounted = true;
      }
    },
    p(new_ctx, dirty) {
      ctx = new_ctx;
      if (current_block_type !== (current_block_type = select_block_type_1(ctx, dirty))) {
        if_block.d(1);
        if_block = current_block_type(ctx);
        if (if_block) {
          if_block.c();
          if_block.m(div0, t0);
        }
      }
      const taskitemcomponent_changes = {};
      if (dirty & /*filtered*/
      32)
        taskitemcomponent_changes.content = /*item*/
        ctx[23].description;
      taskitemcomponent.$set(taskitemcomponent_changes);
      if ((!current || dirty & /*filtered*/
      32) && t2_value !== (t2_value = /*progressText*/
      ctx[13](
        /*item*/
        ctx[23]
      ) + ""))
        set_data(t2, t2_value);
      if (!current || dirty & /*filtered*/
      32) {
        set_style(div2, "background", "linear-gradient(to right, rgba(var(--color-green-rgb),0.25) " + /*progress*/
        ctx[12](
          /*item*/
          ctx[23]
        ) + "%, transparent 0%)");
      }
      if (!current || dirty & /*filtered*/
      32 && div2_class_value !== (div2_class_value = "pomodoro-tasks-item " + /*item*/
      (ctx[23].checked ? "pomodoro-tasks-checked" : "") + " svelte-1ipipwe")) {
        attr(div2, "class", div2_class_value);
      }
    },
    i(local) {
      if (current)
        return;
      transition_in(taskitemcomponent.$$.fragment, local);
      current = true;
    },
    o(local) {
      transition_out(taskitemcomponent.$$.fragment, local);
      current = false;
    },
    d(detaching) {
      if (detaching) {
        detach(div2);
      }
      if_block.d();
      destroy_component(taskitemcomponent);
      mounted = false;
      run_all(dispose);
    }
  };
}
function create_fragment2(ctx) {
  let if_block_anchor;
  let current;
  let if_block = (
    /*$tracker*/
    ctx[6].file && create_if_block(ctx)
  );
  return {
    c() {
      if (if_block)
        if_block.c();
      if_block_anchor = empty();
    },
    m(target, anchor) {
      if (if_block)
        if_block.m(target, anchor);
      insert(target, if_block_anchor, anchor);
      current = true;
    },
    p(ctx2, [dirty]) {
      if (
        /*$tracker*/
        ctx2[6].file
      ) {
        if (if_block) {
          if_block.p(ctx2, dirty);
          if (dirty & /*$tracker*/
          64) {
            transition_in(if_block, 1);
          }
        } else {
          if_block = create_if_block(ctx2);
          if_block.c();
          transition_in(if_block, 1);
          if_block.m(if_block_anchor.parentNode, if_block_anchor);
        }
      } else if (if_block) {
        group_outros();
        transition_out(if_block, 1, 1, () => {
          if_block = null;
        });
        check_outros();
      }
    },
    i(local) {
      if (current)
        return;
      transition_in(if_block);
      current = true;
    },
    o(local) {
      transition_out(if_block);
      current = false;
    },
    d(detaching) {
      if (detaching) {
        detach(if_block_anchor);
      }
      if (if_block)
        if_block.d(detaching);
    }
  };
}
function instance2($$self, $$props, $$invalidate) {
  let filtered;
  let $settings;
  let $tasks, $$unsubscribe_tasks = noop, $$subscribe_tasks = () => ($$unsubscribe_tasks(), $$unsubscribe_tasks = subscribe(tasks, ($$value) => $$invalidate(4, $tasks = $$value)), tasks);
  let $tracker, $$unsubscribe_tracker = noop, $$subscribe_tracker = () => ($$unsubscribe_tracker(), $$unsubscribe_tracker = subscribe(tracker, ($$value) => $$invalidate(6, $tracker = $$value)), tracker);
  component_subscribe($$self, settings, ($$value) => $$invalidate(22, $settings = $$value));
  $$self.$$.on_destroy.push(() => $$unsubscribe_tasks());
  $$self.$$.on_destroy.push(() => $$unsubscribe_tracker());
  let { tasks } = $$props;
  $$subscribe_tasks();
  let { tracker } = $$props;
  $$subscribe_tracker();
  let { render } = $$props;
  const r = (content, el) => {
    render(content, el);
  };
  let status = "";
  let query = "";
  const activeTask = (task) => {
    tracker.active(task);
  };
  const togglePinned = () => {
    tracker.togglePinned();
  };
  const changeTaskName = (e) => {
    let target = e.target;
    tracker.setTaskName(target.value);
  };
  const removeTask = () => {
    tracker.clear();
  };
  const progress = (item) => {
    if (!$settings.showTaskProgress) {
      return 0;
    }
    if (item.expected > 0 && item.actual >= 0) {
      return (item.actual / item.expected * 100).toFixed(2);
    }
    return 0;
  };
  const progressText = (item) => {
    let { actual, expected } = item;
    if (expected > 0) {
      let unfinished = expected - actual;
      let max = Math.max(expected, actual);
      if (max > 10) {
        if (unfinished > 0) {
          return `\u25CC x ${unfinished} \u{1F345} x ${actual}`;
        } else {
          return `\u{1F345} x ${expected}  \u{1F96B} x ${Math.abs(unfinished)}`;
        }
      } else {
        if (unfinished > 0) {
          return `${"\u{1F345}".repeat(actual)}${"\u25CC".repeat(unfinished)}`;
        } else {
          return `${"\u{1F345}".repeat(expected)}${"\u{1F96B}".repeat(Math.abs(unfinished))}`;
        }
      }
    } else {
      return actual > 10 ? `\u{1F345} x ${actual}` : actual > 0 ? `${"\u{1F345}".repeat(actual)}` : `- -`;
    }
  };
  const openFile = (e) => {
    tracker.openFile(e);
  };
  const showTaskMenu = (task) => (e) => {
    const menu = new import_obsidian3.Menu();
    menu.addItem((item) => {
      item.setTitle("Open").onClick(() => {
        tracker.openTask(e, task);
      });
    });
    menu.showAtMouseEvent(e);
  };
  const click_handler = () => $$invalidate(2, status = "");
  const click_handler_1 = () => $$invalidate(2, status = "todo");
  const click_handler_2 = () => $$invalidate(2, status = "completed");
  function input_input_handler() {
    query = this.value;
    $$invalidate(3, query);
  }
  const click_handler_3 = (item) => {
    activeTask(item);
  };
  $$self.$$set = ($$props2) => {
    if ("tasks" in $$props2)
      $$subscribe_tasks($$invalidate(0, tasks = $$props2.tasks));
    if ("tracker" in $$props2)
      $$subscribe_tracker($$invalidate(1, tracker = $$props2.tracker));
    if ("render" in $$props2)
      $$invalidate(16, render = $$props2.render);
  };
  $$self.$$.update = () => {
    if ($$self.$$.dirty & /*$tasks, query, status*/
    28) {
      $:
        $$invalidate(5, filtered = $tasks ? $tasks.list.filter((item) => {
          let statusMatch = true;
          let textMatch = true;
          if (query) {
            textMatch = item.name.toLowerCase().includes(query.toLowerCase());
          }
          if (status) {
            if (status === "todo")
              statusMatch = !item.checked;
            if (status === "completed")
              statusMatch = item.checked;
          }
          return statusMatch && textMatch;
        }) : []);
    }
  };
  return [
    tasks,
    tracker,
    status,
    query,
    $tasks,
    filtered,
    $tracker,
    r,
    activeTask,
    togglePinned,
    changeTaskName,
    removeTask,
    progress,
    progressText,
    openFile,
    showTaskMenu,
    render,
    click_handler,
    click_handler_1,
    click_handler_2,
    input_input_handler,
    click_handler_3
  ];
}
var TasksComponent = class extends SvelteComponent {
  constructor(options) {
    super();
    init(this, options, instance2, create_fragment2, safe_not_equal, { tasks: 0, tracker: 1, render: 16 }, add_css2);
  }
};
var TasksComponent_default = TasksComponent;

// src/TimerSettingsComponent.svelte
function add_css3(target) {
  append_styles(target, "svelte-5jyrhn", ".pomodoro-settings-wrapper.svelte-5jyrhn.svelte-5jyrhn,.pomodoro-settings-list.svelte-5jyrhn.svelte-5jyrhn,.pomodoro-settings-item.svelte-5jyrhn.svelte-5jyrhn{width:100%}.pomodoro-settings-wrapper.svelte-5jyrhn.svelte-5jyrhn{border:1px solid var(--background-modifier-border);border-radius:5px}.pomodoro-settings-item.svelte-5jyrhn.svelte-5jyrhn{display:flex;font-size:0.8rem;align-items:center;justify-content:space-between;height:2rem;padding:0.5rem 1rem}.pomodoro-settings-item.svelte-5jyrhn+.pomodoro-settings-item.svelte-5jyrhn{border-top:1px solid var(--background-modifier-border)}.pomodoro-settings-item.svelte-5jyrhn input[type='number'].svelte-5jyrhn{font-size:0.8rem;border:none;border-radius:0;height:0.8rem;text-align:end;background:transparent}.pomodoro-settings-item.svelte-5jyrhn input[type='number'].svelte-5jyrhn:active{border:none;box-shadow:none}.pomodoro-settings-item.svelte-5jyrhn input[type='number'].svelte-5jyrhn:focus{border:none;box-shadow:none}");
}
function create_fragment3(ctx) {
  let div19;
  let div18;
  let div2;
  let div0;
  let t1;
  let div1;
  let input0;
  let input0_value_value;
  let t2;
  let div5;
  let div3;
  let t4;
  let div4;
  let input1;
  let input1_value_value;
  let t5;
  let div8;
  let div6;
  let t7;
  let div7;
  let input2;
  let t8;
  let div11;
  let div9;
  let t10;
  let div10;
  let input3;
  let t11;
  let div14;
  let div12;
  let t13;
  let div13;
  let input4;
  let t14;
  let div17;
  let div15;
  let t16;
  let div16;
  let input5;
  let mounted;
  let dispose;
  return {
    c() {
      div19 = element("div");
      div18 = element("div");
      div2 = element("div");
      div0 = element("div");
      div0.textContent = "Work";
      t1 = space();
      div1 = element("div");
      input0 = element("input");
      t2 = space();
      div5 = element("div");
      div3 = element("div");
      div3.textContent = "Break";
      t4 = space();
      div4 = element("div");
      input1 = element("input");
      t5 = space();
      div8 = element("div");
      div6 = element("div");
      div6.textContent = "Auto-start";
      t7 = space();
      div7 = element("div");
      input2 = element("input");
      t8 = space();
      div11 = element("div");
      div9 = element("div");
      div9.textContent = "Continue After Zero";
      t10 = space();
      div10 = element("div");
      input3 = element("input");
      t11 = space();
      div14 = element("div");
      div12 = element("div");
      div12.textContent = "Notification Sound";
      t13 = space();
      div13 = element("div");
      input4 = element("input");
      t14 = space();
      div17 = element("div");
      div15 = element("div");
      div15.textContent = "Prefer Saving to Task File";
      t16 = space();
      div16 = element("div");
      input5 = element("input");
      attr(div0, "class", "pomodoro-settings-label");
      input0.value = input0_value_value = /*$settings*/
      ctx[0].workLen;
      attr(input0, "min", "1");
      attr(input0, "type", "number");
      attr(input0, "class", "svelte-5jyrhn");
      attr(div1, "class", "pomodoro-settings-control");
      attr(div2, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div3, "class", "pomodoro-settings-label");
      input1.value = input1_value_value = /*$settings*/
      ctx[0].breakLen;
      attr(input1, "min", "0");
      attr(input1, "type", "number");
      attr(input1, "class", "svelte-5jyrhn");
      attr(div4, "class", "pomodoro-settings-control");
      attr(div5, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div6, "class", "pomodoro-settings-label");
      attr(input2, "type", "checkbox");
      attr(div7, "class", "pomodoro-settings-control");
      attr(div8, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div9, "class", "pomodoro-settings-label");
      attr(input3, "type", "checkbox");
      attr(div10, "class", "pomodoro-settings-control");
      attr(div11, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div12, "class", "pomodoro-settings-label");
      attr(input4, "type", "checkbox");
      attr(div13, "class", "pomodoro-settings-control");
      attr(div14, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div15, "class", "pomodoro-settings-label");
      attr(input5, "type", "checkbox");
      attr(div16, "class", "pomodoro-settings-control");
      attr(div17, "class", "pomodoro-settings-item svelte-5jyrhn");
      attr(div18, "class", "pomodoro-settings-list svelte-5jyrhn");
      attr(div19, "class", "pomodoro-settings-wrapper svelte-5jyrhn");
    },
    m(target, anchor) {
      insert(target, div19, anchor);
      append(div19, div18);
      append(div18, div2);
      append(div2, div0);
      append(div2, t1);
      append(div2, div1);
      append(div1, input0);
      append(div18, t2);
      append(div18, div5);
      append(div5, div3);
      append(div5, t4);
      append(div5, div4);
      append(div4, input1);
      append(div18, t5);
      append(div18, div8);
      append(div8, div6);
      append(div8, t7);
      append(div8, div7);
      append(div7, input2);
      input2.checked = /*$settings*/
      ctx[0].autostart;
      append(div18, t8);
      append(div18, div11);
      append(div11, div9);
      append(div11, t10);
      append(div11, div10);
      append(div10, input3);
      input3.checked = /*$settings*/
      ctx[0].continueAfterZero;
      append(div18, t11);
      append(div18, div14);
      append(div14, div12);
      append(div14, t13);
      append(div14, div13);
      append(div13, input4);
      input4.checked = /*$settings*/
      ctx[0].notificationSound;
      append(div18, t14);
      append(div18, div17);
      append(div17, div15);
      append(div17, t16);
      append(div17, div16);
      append(div16, input5);
      input5.checked = /*$settings*/
      ctx[0].logFocused;
      if (!mounted) {
        dispose = [
          listen(
            input0,
            "change",
            /*updateWorkLen*/
            ctx[1]
          ),
          listen(
            input1,
            "change",
            /*updateBreakLen*/
            ctx[2]
          ),
          listen(
            input2,
            "change",
            /*input2_change_handler*/
            ctx[3]
          ),
          listen(
            input3,
            "change",
            /*input3_change_handler*/
            ctx[4]
          ),
          listen(
            input4,
            "change",
            /*input4_change_handler*/
            ctx[5]
          ),
          listen(
            input5,
            "change",
            /*input5_change_handler*/
            ctx[6]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, [dirty]) {
      if (dirty & /*$settings*/
      1 && input0_value_value !== (input0_value_value = /*$settings*/
      ctx2[0].workLen) && input0.value !== input0_value_value) {
        input0.value = input0_value_value;
      }
      if (dirty & /*$settings*/
      1 && input1_value_value !== (input1_value_value = /*$settings*/
      ctx2[0].breakLen) && input1.value !== input1_value_value) {
        input1.value = input1_value_value;
      }
      if (dirty & /*$settings*/
      1) {
        input2.checked = /*$settings*/
        ctx2[0].autostart;
      }
      if (dirty & /*$settings*/
      1) {
        input3.checked = /*$settings*/
        ctx2[0].continueAfterZero;
      }
      if (dirty & /*$settings*/
      1) {
        input4.checked = /*$settings*/
        ctx2[0].notificationSound;
      }
      if (dirty & /*$settings*/
      1) {
        input5.checked = /*$settings*/
        ctx2[0].logFocused;
      }
    },
    i: noop,
    o: noop,
    d(detaching) {
      if (detaching) {
        detach(div19);
      }
      mounted = false;
      run_all(dispose);
    }
  };
}
function instance3($$self, $$props, $$invalidate) {
  let $settings;
  component_subscribe($$self, settings, ($$value) => $$invalidate(0, $settings = $$value));
  const updateWorkLen = (e) => {
    const target = e.target;
    const value = parseInt(target.value);
    settings.update((s2) => {
      if (value >= 1) {
        s2.workLen = value;
      }
      target.value = s2.workLen.toString();
      return s2;
    });
  };
  const updateBreakLen = (e) => {
    const target = e.target;
    const value = parseInt(target.value);
    settings.update((s2) => {
      if (value >= 0) {
        s2.breakLen = value;
      }
      target.value = s2.workLen.toString();
      return s2;
    });
  };
  function input2_change_handler() {
    $settings.autostart = this.checked;
    settings.set($settings);
  }
  function input3_change_handler() {
    $settings.continueAfterZero = this.checked;
    settings.set($settings);
  }
  function input4_change_handler() {
    $settings.notificationSound = this.checked;
    settings.set($settings);
  }
  function input5_change_handler() {
    $settings.logFocused = this.checked;
    settings.set($settings);
  }
  return [
    $settings,
    updateWorkLen,
    updateBreakLen,
    input2_change_handler,
    input3_change_handler,
    input4_change_handler,
    input5_change_handler
  ];
}
var TimerSettingsComponent = class extends SvelteComponent {
  constructor(options) {
    super();
    init(this, options, instance3, create_fragment3, safe_not_equal, {}, add_css3);
  }
};
var TimerSettingsComponent_default = TimerSettingsComponent;

// src/TimerViewComponent.svelte
function add_css4(target) {
  append_styles(target, "svelte-1bkzjfd", ".container.svelte-1bkzjfd.svelte-1bkzjfd{width:100%;min-width:200px;display:flex;flex-direction:column;height:100%}.main.svelte-1bkzjfd.svelte-1bkzjfd{width:100%;display:flex;flex-direction:column;align-items:center;z-index:2}.timer.svelte-1bkzjfd.svelte-1bkzjfd{position:relative;width:160px;height:160px}.timer.svelte-1bkzjfd svg.svelte-1bkzjfd{-webkit-transform:rotate(-90deg);transform:rotate(-90deg);z-index:3}.timer-display.svelte-1bkzjfd.svelte-1bkzjfd{position:absolute;width:100%;height:160px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;z-index:4;padding:30px}.timer-text.svelte-1bkzjfd.svelte-1bkzjfd{display:block;color:var(--pomodoro-timer-text-color);font-size:1.1em;font-weight:bold;margin-block-start:1rem;margin-block-end:1.75rem}.status.svelte-1bkzjfd.svelte-1bkzjfd{font-size:0.7rem;display:flex;align-items:center}.status.svelte-1bkzjfd span.svelte-1bkzjfd{display:inline-block}.circle_timer.svelte-1bkzjfd.svelte-1bkzjfd{stroke:var(--pomodoro-timer-color)}.circle_animation.svelte-1bkzjfd.svelte-1bkzjfd{stroke-dasharray:440;stroke-dashoffset:440;stroke:var(--pomodoro-timer-elapsed-color)}.btn-group.svelte-1bkzjfd.svelte-1bkzjfd{margin-top:1rem;display:flex;justify-content:space-between;width:160px}.control.svelte-1bkzjfd.svelte-1bkzjfd{cursor:pointer}.control.svelte-1bkzjfd.svelte-1bkzjfd:hover{opacity:0.7}.control.svelte-1bkzjfd svg.svelte-1bkzjfd:active{opacity:0.5}.pomodoro-extra.svelte-1bkzjfd.svelte-1bkzjfd{width:100%;margin-top:2rem}.breath.svelte-1bkzjfd.svelte-1bkzjfd{width:5px;height:5px;margin-top:5px;display:inline-block;position:absolute;left:55px;background-color:var(--pomodoro-timer-dot-color);border-radius:5px;transform:translate(-50%, -50%);animation:svelte-1bkzjfd-blink 1s linear infinite}@keyframes svelte-1bkzjfd-blink{0%,100%{opacity:1}50%{opacity:0}}");
}
function create_if_block_42(ctx) {
  let span;
  return {
    c() {
      span = element("span");
      attr(span, "class", "breath svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, span, anchor);
    },
    d(detaching) {
      if (detaching) {
        detach(span);
      }
    }
  };
}
function create_else_block_12(ctx) {
  let span;
  return {
    c() {
      span = element("span");
      span.textContent = "Break";
      attr(span, "class", "mode svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, span, anchor);
    },
    d(detaching) {
      if (detaching) {
        detach(span);
      }
    }
  };
}
function create_if_block_32(ctx) {
  let span;
  return {
    c() {
      span = element("span");
      span.textContent = "Work";
      attr(span, "class", "mode svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, span, anchor);
    },
    d(detaching) {
      if (detaching) {
        detach(span);
      }
    }
  };
}
function create_else_block2(ctx) {
  let span;
  let mounted;
  let dispose;
  return {
    c() {
      span = element("span");
      span.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause svelte-1bkzjfd"><rect width="4" height="16" x="6" y="4"></rect><rect width="4" height="16" x="14" y="4"></rect></svg>`;
      attr(span, "class", "control svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, span, anchor);
      if (!mounted) {
        dispose = listen(
          span,
          "click",
          /*pause*/
          ctx[9]
        );
        mounted = true;
      }
    },
    p: noop,
    d(detaching) {
      if (detaching) {
        detach(span);
      }
      mounted = false;
      dispose();
    }
  };
}
function create_if_block_22(ctx) {
  let span;
  let mounted;
  let dispose;
  return {
    c() {
      span = element("span");
      span.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play svelte-1bkzjfd"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
      attr(span, "class", "control svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, span, anchor);
      if (!mounted) {
        dispose = listen(
          span,
          "click",
          /*start*/
          ctx[7]
        );
        mounted = true;
      }
    },
    p: noop,
    d(detaching) {
      if (detaching) {
        detach(span);
      }
      mounted = false;
      dispose();
    }
  };
}
function create_if_block_12(ctx) {
  let timersettingscomponent;
  let current;
  timersettingscomponent = new TimerSettingsComponent_default({});
  return {
    c() {
      create_component(timersettingscomponent.$$.fragment);
    },
    m(target, anchor) {
      mount_component(timersettingscomponent, target, anchor);
      current = true;
    },
    p: noop,
    i(local) {
      if (current)
        return;
      transition_in(timersettingscomponent.$$.fragment, local);
      current = true;
    },
    o(local) {
      transition_out(timersettingscomponent.$$.fragment, local);
      current = false;
    },
    d(detaching) {
      destroy_component(timersettingscomponent, detaching);
    }
  };
}
function create_if_block2(ctx) {
  let taskscomponent;
  let current;
  taskscomponent = new TasksComponent_default({
    props: {
      tasks: (
        /*tasks*/
        ctx[1]
      ),
      tracker: (
        /*tracker*/
        ctx[2]
      ),
      render: (
        /*render*/
        ctx[3]
      )
    }
  });
  return {
    c() {
      create_component(taskscomponent.$$.fragment);
    },
    m(target, anchor) {
      mount_component(taskscomponent, target, anchor);
      current = true;
    },
    p(ctx2, dirty) {
      const taskscomponent_changes = {};
      if (dirty & /*tasks*/
      2)
        taskscomponent_changes.tasks = /*tasks*/
        ctx2[1];
      if (dirty & /*tracker*/
      4)
        taskscomponent_changes.tracker = /*tracker*/
        ctx2[2];
      if (dirty & /*render*/
      8)
        taskscomponent_changes.render = /*render*/
        ctx2[3];
      taskscomponent.$set(taskscomponent_changes);
    },
    i(local) {
      if (current)
        return;
      transition_in(taskscomponent.$$.fragment, local);
      current = true;
    },
    o(local) {
      transition_out(taskscomponent.$$.fragment, local);
      current = false;
    },
    d(detaching) {
      destroy_component(taskscomponent, detaching);
    }
  };
}
function create_fragment4(ctx) {
  let div7;
  let div5;
  let div3;
  let div2;
  let div0;
  let t0;
  let t1;
  let span0;
  let t2;
  let div1;
  let span1;
  let t3_value = (
    /*$timer*/
    ctx[4].remained.human + ""
  );
  let t3;
  let t4;
  let svg0;
  let g;
  let circle0;
  let circle1;
  let t5;
  let div4;
  let span2;
  let t6;
  let t7;
  let span3;
  let t8;
  let span4;
  let t9;
  let span5;
  let t10;
  let div6;
  let current_block_type_index;
  let if_block3;
  let current;
  let mounted;
  let dispose;
  let if_block0 = (
    /*$timer*/
    ctx[4].running && create_if_block_42(ctx)
  );
  function select_block_type(ctx2, dirty) {
    if (
      /*$timer*/
      ctx2[4].mode === "WORK"
    )
      return create_if_block_32;
    return create_else_block_12;
  }
  let current_block_type = select_block_type(ctx, -1);
  let if_block1 = current_block_type(ctx);
  function select_block_type_1(ctx2, dirty) {
    if (!/*$timer*/
    ctx2[4].running)
      return create_if_block_22;
    return create_else_block2;
  }
  let current_block_type_1 = select_block_type_1(ctx, -1);
  let if_block2 = current_block_type_1(ctx);
  const if_block_creators = [create_if_block2, create_if_block_12];
  const if_blocks = [];
  function select_block_type_2(ctx2, dirty) {
    if (
      /*extra*/
      ctx2[5] == "tasks"
    )
      return 0;
    if (
      /*extra*/
      ctx2[5] == "settings"
    )
      return 1;
    return -1;
  }
  if (~(current_block_type_index = select_block_type_2(ctx, -1))) {
    if_block3 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx);
  }
  return {
    c() {
      div7 = element("div");
      div5 = element("div");
      div3 = element("div");
      div2 = element("div");
      div0 = element("div");
      if (if_block0)
        if_block0.c();
      t0 = space();
      if_block1.c();
      t1 = space();
      span0 = element("span");
      t2 = space();
      div1 = element("div");
      span1 = element("span");
      t3 = text(t3_value);
      t4 = space();
      svg0 = svg_element("svg");
      g = svg_element("g");
      circle0 = svg_element("circle");
      circle1 = svg_element("circle");
      t5 = space();
      div4 = element("div");
      span2 = element("span");
      span2.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-todo svelte-1bkzjfd"><rect x="3" y="5" width="6" height="6" rx="1"></rect><path d="m3 17 2 2 4-4"></path><path d="M13 6h8"></path><path d="M13 12h8"></path><path d="M13 18h8"></path></svg>`;
      t6 = space();
      if_block2.c();
      t7 = space();
      span3 = element("span");
      span3.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw svelte-1bkzjfd"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>`;
      t8 = space();
      span4 = element("span");
      span4.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw svelte-1bkzjfd"><polygon points="19,12 5,21 5,3 " id="polygon1" transform="matrix(0.48966371,0,0,1.0321186,2.26259,-0.38542317)"></polygon><polygon points="5,3 19,12 5,21 " id="polygon2" transform="matrix(0.48966371,0,0,1.0321186,10.83146,-0.38542317)"></polygon></svg>`;
      t9 = space();
      span5 = element("span");
      span5.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-settings-2 svelte-1bkzjfd"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></svg>`;
      t10 = space();
      div6 = element("div");
      if (if_block3)
        if_block3.c();
      attr(span0, "class", "svelte-1bkzjfd");
      attr(div0, "class", "status control svelte-1bkzjfd");
      attr(span1, "class", "timer-text svelte-1bkzjfd");
      attr(div1, "class", "control svelte-1bkzjfd");
      attr(div2, "class", "timer-display svelte-1bkzjfd");
      attr(circle0, "class", "circle_timer svelte-1bkzjfd");
      attr(circle0, "r", "69.85699");
      attr(circle0, "cy", "81");
      attr(circle0, "cx", "81");
      attr(circle0, "stroke-width", "2");
      attr(circle0, "fill", "none");
      attr(circle1, "class", "circle_animation svelte-1bkzjfd");
      attr(circle1, "r", "69.85699");
      attr(circle1, "cy", "81");
      attr(circle1, "cx", "81");
      attr(circle1, "stroke-width", "8");
      attr(circle1, "fill", "none");
      set_style(
        circle1,
        "stroke-dashoffset",
        /*strokeOffset*/
        ctx[6]
      );
      attr(svg0, "class", "timer svelte-1bkzjfd");
      attr(svg0, "width", "160");
      attr(svg0, "height", "160");
      attr(svg0, "xmlns", "http://www.w3.org/2000/svg");
      attr(div3, "class", "timer svelte-1bkzjfd");
      attr(span2, "class", "control svelte-1bkzjfd");
      attr(span3, "class", "control svelte-1bkzjfd");
      attr(span4, "class", "control svelte-1bkzjfd");
      attr(span5, "class", "control svelte-1bkzjfd");
      attr(div4, "class", "btn-group svelte-1bkzjfd");
      attr(div5, "class", "main svelte-1bkzjfd");
      attr(div6, "class", "pomodoro-extra svelte-1bkzjfd");
      attr(div7, "class", "container svelte-1bkzjfd");
    },
    m(target, anchor) {
      insert(target, div7, anchor);
      append(div7, div5);
      append(div5, div3);
      append(div3, div2);
      append(div2, div0);
      if (if_block0)
        if_block0.m(div0, null);
      append(div0, t0);
      if_block1.m(div0, null);
      append(div0, t1);
      append(div0, span0);
      append(div2, t2);
      append(div2, div1);
      append(div1, span1);
      append(span1, t3);
      append(div3, t4);
      append(div3, svg0);
      append(svg0, g);
      append(g, circle0);
      append(g, circle1);
      append(div5, t5);
      append(div5, div4);
      append(div4, span2);
      append(div4, t6);
      if_block2.m(div4, null);
      append(div4, t7);
      append(div4, span3);
      append(div4, t8);
      append(div4, span4);
      append(div4, t9);
      append(div4, span5);
      append(div7, t10);
      append(div7, div6);
      if (~current_block_type_index) {
        if_blocks[current_block_type_index].m(div6, null);
      }
      current = true;
      if (!mounted) {
        dispose = [
          listen(
            div0,
            "click",
            /*toggleMode*/
            ctx[12]
          ),
          listen(
            div1,
            "click",
            /*toggleTimer*/
            ctx[11]
          ),
          listen(
            span2,
            "click",
            /*click_handler*/
            ctx[14]
          ),
          listen(
            span3,
            "click",
            /*reset*/
            ctx[8]
          ),
          listen(
            span4,
            "click",
            /*skip*/
            ctx[10]
          ),
          listen(
            span5,
            "click",
            /*click_handler_1*/
            ctx[15]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, [dirty]) {
      if (
        /*$timer*/
        ctx2[4].running
      ) {
        if (if_block0) {
        } else {
          if_block0 = create_if_block_42(ctx2);
          if_block0.c();
          if_block0.m(div0, t0);
        }
      } else if (if_block0) {
        if_block0.d(1);
        if_block0 = null;
      }
      if (current_block_type !== (current_block_type = select_block_type(ctx2, dirty))) {
        if_block1.d(1);
        if_block1 = current_block_type(ctx2);
        if (if_block1) {
          if_block1.c();
          if_block1.m(div0, t1);
        }
      }
      if ((!current || dirty & /*$timer*/
      16) && t3_value !== (t3_value = /*$timer*/
      ctx2[4].remained.human + ""))
        set_data(t3, t3_value);
      if (!current || dirty & /*strokeOffset*/
      64) {
        set_style(
          circle1,
          "stroke-dashoffset",
          /*strokeOffset*/
          ctx2[6]
        );
      }
      if (current_block_type_1 === (current_block_type_1 = select_block_type_1(ctx2, dirty)) && if_block2) {
        if_block2.p(ctx2, dirty);
      } else {
        if_block2.d(1);
        if_block2 = current_block_type_1(ctx2);
        if (if_block2) {
          if_block2.c();
          if_block2.m(div4, t7);
        }
      }
      let previous_block_index = current_block_type_index;
      current_block_type_index = select_block_type_2(ctx2, dirty);
      if (current_block_type_index === previous_block_index) {
        if (~current_block_type_index) {
          if_blocks[current_block_type_index].p(ctx2, dirty);
        }
      } else {
        if (if_block3) {
          group_outros();
          transition_out(if_blocks[previous_block_index], 1, 1, () => {
            if_blocks[previous_block_index] = null;
          });
          check_outros();
        }
        if (~current_block_type_index) {
          if_block3 = if_blocks[current_block_type_index];
          if (!if_block3) {
            if_block3 = if_blocks[current_block_type_index] = if_block_creators[current_block_type_index](ctx2);
            if_block3.c();
          } else {
            if_block3.p(ctx2, dirty);
          }
          transition_in(if_block3, 1);
          if_block3.m(div6, null);
        } else {
          if_block3 = null;
        }
      }
    },
    i(local) {
      if (current)
        return;
      transition_in(if_block3);
      current = true;
    },
    o(local) {
      transition_out(if_block3);
      current = false;
    },
    d(detaching) {
      if (detaching) {
        detach(div7);
      }
      if (if_block0)
        if_block0.d();
      if_block1.d();
      if_block2.d();
      if (~current_block_type_index) {
        if_blocks[current_block_type_index].d();
      }
      mounted = false;
      run_all(dispose);
    }
  };
}
var offset = 440;
function instance4($$self, $$props, $$invalidate) {
  let strokeOffset;
  let $timer, $$unsubscribe_timer = noop, $$subscribe_timer = () => ($$unsubscribe_timer(), $$unsubscribe_timer = subscribe(timer, ($$value) => $$invalidate(4, $timer = $$value)), timer);
  $$self.$$.on_destroy.push(() => $$unsubscribe_timer());
  let { timer } = $$props;
  $$subscribe_timer();
  let { tasks } = $$props;
  let { tracker } = $$props;
  let { render } = $$props;
  let extra = "tasks";
  const start = () => {
    if (!$timer.running) {
      timer.start();
    }
  };
  const reset = () => {
    timer.reset();
  };
  const pause = () => {
    if ($timer.running) {
      timer.pause();
    }
  };
  const skip = () => {
    timer.reset();
    timer.toggleMode();
  };
  const toggleTimer = () => {
    timer.toggleTimer();
  };
  const toggleMode = () => {
    timer.toggleMode();
  };
  const toggleExtra = (value) => {
    if (extra === value) {
      $$invalidate(5, extra = "close");
      return;
    }
    $$invalidate(5, extra = value);
  };
  const click_handler = () => {
    toggleExtra("tasks");
  };
  const click_handler_1 = () => {
    toggleExtra("settings");
  };
  $$self.$$set = ($$props2) => {
    if ("timer" in $$props2)
      $$subscribe_timer($$invalidate(0, timer = $$props2.timer));
    if ("tasks" in $$props2)
      $$invalidate(1, tasks = $$props2.tasks);
    if ("tracker" in $$props2)
      $$invalidate(2, tracker = $$props2.tracker);
    if ("render" in $$props2)
      $$invalidate(3, render = $$props2.render);
  };
  $$self.$$.update = () => {
    if ($$self.$$.dirty & /*$timer*/
    16) {
      $:
        $$invalidate(6, strokeOffset = $timer.remained.millis / $timer.count * offset);
    }
  };
  return [
    timer,
    tasks,
    tracker,
    render,
    $timer,
    extra,
    strokeOffset,
    start,
    reset,
    pause,
    skip,
    toggleTimer,
    toggleMode,
    toggleExtra,
    click_handler,
    click_handler_1
  ];
}
var TimerViewComponent = class extends SvelteComponent {
  constructor(options) {
    super();
    init(
      this,
      options,
      instance4,
      create_fragment4,
      safe_not_equal,
      {
        timer: 0,
        tasks: 1,
        tracker: 2,
        render: 3
      },
      add_css4
    );
  }
};
var TimerViewComponent_default = TimerViewComponent;

// src/TimerView.ts
var import_obsidian5 = require("obsidian");
var VIEW_TYPE_TIMER = "timer-view";
var TimerView = class extends import_obsidian4.ItemView {
  constructor(plugin, leaf) {
    super(leaf);
    this.plugin = plugin;
    this.icon = "timer";
  }
  getViewType() {
    return VIEW_TYPE_TIMER;
  }
  getDisplayText() {
    return "Timer";
  }
  async onOpen() {
    this.component = new TimerViewComponent_default({
      target: this.contentEl,
      props: {
        timer: this.plugin.timer,
        tasks: this.plugin.tasks,
        tracker: this.plugin.tracker,
        render: (content, el) => {
          import_obsidian5.MarkdownRenderer.render(
            this.plugin.app,
            content,
            el,
            "",
            this
          );
        }
      }
    });
  }
  async onClose() {
    var _a;
    (_a = this.component) == null ? void 0 : _a.$destroy();
  }
};

// src/main.ts
var import_obsidian10 = require("obsidian");

// src/StatusBarComponent.svelte
var import_obsidian8 = require("obsidian");

// src/clock.worker.ts
function inlineWorker() {
  let blob = new Blob(['"use strict";var i=!1,t,f,n,s,a=!1,l=e=>{i&&(t===void 0?(t=e,s=e,requestAnimationFrame(l)):(n+=e-s,a?n>=1e3&&(self.postMessage(n),n=0):self.postMessage(e-s),requestAnimationFrame(l),s=e))};self.onmessage=async({data:e})=>{e.start?(a=e.lowFps,i||(i=!0,n=0,f=new Date().getTime(),requestAnimationFrame(l))):(i=!1,t=void 0,f=void 0,s=void 0)};\n'], { type: "text/javascript" });
  let url = URL.createObjectURL(blob);
  let worker = new Worker(url);
  URL.revokeObjectURL(url);
  return worker;
}

// src/Timer.ts
var import_obsidian7 = require("obsidian");

// src/Logger.ts
var import_obsidian6 = require("obsidian");
var Logger = class {
  constructor(plugin) {
    this.plugin = plugin;
  }
  async log(ctx) {
    const logFile = await this.resolveLogFile(ctx);
    const log = this.createLog(ctx);
    if (logFile) {
      const logText = await this.toText(log, logFile);
      if (logText) {
        await this.plugin.app.vault.append(logFile, `
${logText}`);
      }
    }
    return logFile;
  }
  async resolveLogFile(ctx) {
    const settings2 = this.plugin.getSettings();
    if (settings2.logLevel !== "ALL" && settings2.logLevel !== ctx.mode) {
      return;
    }
    if (settings2.logFocused && ctx.task.path && ctx.task.path.endsWith("md")) {
      const file = this.plugin.app.vault.getAbstractFileByPath(
        ctx.task.path
      );
      if (file && file instanceof import_obsidian6.TFile) {
        return file;
      }
    }
    if (settings2.logFile === "NONE") {
      return;
    }
    if (settings2.logFile === "DAILY") {
      return await getDailyNoteFile();
    }
    if (settings2.logFile == "WEEKLY") {
      return await getWeeklyNoteFile();
    }
    if (settings2.logFile === "FILE") {
      if (settings2.logPath) {
        let path = settings2.logPath;
        if (!path.endsWith("md")) {
          path += ".md";
        }
        try {
          return await ensureFileExists(this.plugin.app, path);
        } catch (error) {
          if (error instanceof Error) {
            new import_obsidian6.Notice(error.message);
          }
          return;
        }
      }
    }
  }
  createLog(ctx) {
    return {
      mode: ctx.mode,
      duration: Math.floor(ctx.elapsed / 6e4),
      begin: ctx.startTime,
      end: new Date().getTime(),
      session: ctx.duration,
      task: ctx.task,
      finished: ctx.count <= ctx.elapsed
    };
  }
  async toText(log, file) {
    const settings2 = this.plugin.getSettings();
    if (settings2.logFormat === "CUSTOM" && getTemplater(this.plugin.app)) {
      try {
        return await parseWithTemplater(
          this.plugin.app,
          file,
          settings2.logTemplate,
          log
        );
      } catch (e) {
        new import_obsidian6.Notice("Invalid template");
        console.error("invalid templat:", e);
        return "";
      }
    } else {
      if (!log.finished) {
        return "";
      }
      let begin = (0, import_obsidian6.moment)(log.begin);
      let end = (0, import_obsidian6.moment)(log.end);
      if (settings2.logFormat === "SIMPLE") {
        return `**${log.mode}(${log.duration}m)**: ${begin.format(
          "HH:mm"
        )} - ${end.format("HH:mm")}`;
      }
      if (settings2.logFormat === "VERBOSE") {
        const emoji = log.mode == "WORK" ? "\u{1F345}" : "\u{1F964}";
        const durationMinutes = Math.round(end.diff(begin, "minutes", true));
        return `- ${emoji} (pomodoro::${log.mode}) (duration:: ${durationMinutes}m) (begin:: ${begin.format(
          "YYYY-MM-DD HH:mm"
        )}) - (end:: ${end.format("YYYY-MM-DD HH:mm")})`;
      }
      return "";
    }
  }
};

// src/Notification.ts
var Notification_default = "data:audio/ogg;base64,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AABQ4AAAEGCDpsTiAIWGrAQAQgIAHIpiWZrmeZ4niqapmiRJ0zxPFEXRNE1TVUmSpnmeKIqiaZqmqrIsTfM8URRF01RVVYWmeZ4oiqJpqqrqwvM8TxRF0TRV1XXheZ4niqJomqrquhBFUTRN01RNVXVdIIqmaZqqqqquC0RPFE1TVV3XdYHniaJpqqqrui4QTdNUVVV1XVkGmKZpqqrryjJAVVXVdV1XlgGqqqqu67qyDFBV13VdWZZlAK7rurIsywIAAA4cAAACjKCTjCqLsNGECw9AoSErAoAoAADAGKYUU8owJiGkEBrGJIQUQiYlpdJSqiCkUlIpFYRUSiolo5RSailVEFIpqZQKQiollVIAANiBAwDYgYVQaMhKACAPAIAwRinGGHNOIqQUY845JxFSijHnnJNKMeacc85JKRlzzDnnpJTOOeecc1JK5pxzzjkppXPOOeeclFJK55xzTkopJYTOQSellNI555wTAABU4AAAEGCjyOYEI0GFhqwEAFIBAAyOY1ma5nmiaJqWJGma53meKJqmJkma5nmeJ4qqyfM8TxRF0TRVled5niiKommqKtcVRdM0TVVVXbIsiqZpmqrqujBN01RV13VdmKZpqqrrui5sW1VV1XVlGbatqqrqurIMXNd1ZdmWgSy7ruzasgAA8AQHAKACG1ZHOCkaCyw0ZCUAkAEAQBiDkEIIIWUQQgohhJRSCAkAABhwAAAIMKEMFBqyEgBIBQAAjLHWWmuttdZAZ6211lprrYDMWmuttdZaa6211lprrbXWUmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmuttdZaa6211lprrbXWWmuttdZaay2llFJKKaWUUkoppZRSSimllFJKBQD6VTgA+D/YsDrCSdFYYKEhKwGAcAAAwBilGHMMQimlVAgx5px0VFqLsUKIMeckpNRabMVzzkEoIZXWYiyecw5CKSnFVmNRKYRSUkottliLSqGjklJKrdVYjDGppNZai63GYoxJKbTUWosxFiNsTam12GqrsRhjayottBhjjMUIX2RsLabaag3GCCNbLC3VWmswxhjdW4ultpqLMT742lIsMdZcAAB3gwMARIKNM6wknRWOBhcashIACAkAIBBSijHGGHPOOeekUow55pxzDkIIoVSKMcaccw5CCCGUjDHmnHMQQgghhFJKxpxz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";

// src/Timer.ts
var DEFAULT_TASK = {
  actual: 0,
  expected: 0,
  path: "",
  fileName: "",
  text: "",
  name: "",
  status: "",
  blockLink: "",
  checked: false,
  done: "",
  due: "",
  created: "",
  cancelled: "",
  scheduled: "",
  start: "",
  description: "",
  priority: "",
  recurrence: "",
  tags: [],
  line: -1
};
var _Timer = class {
  constructor(plugin) {
    this.unsubscribers = [];
    this.plugin = plugin;
    this.logger = new Logger(plugin);
    let count = this.toMillis(plugin.getSettings().workLen);
    this.state = {
      autostart: plugin.getSettings().autostart,
      continueAfterZero: plugin.getSettings().continueAfterZero,
      workLen: plugin.getSettings().workLen,
      breakLen: plugin.getSettings().breakLen,
      running: false,
      // lastTick: 0,
      mode: "WORK",
      elapsed: 0,
      startTime: null,
      inSession: false,
      duration: plugin.getSettings().workLen,
      count
    };
    let store = writable(this.state);
    this.update = store.update;
    this.store = derived(store, ($state) => ({
      ...$state,
      remained: this.remain($state.count, $state.elapsed),
      finished: $state.count <= $state.elapsed
    }));
    this.subscribe = this.store.subscribe;
    this.unsubscribers.push(
      this.store.subscribe((state) => {
        this.state = state;
      })
    );
    this.clock = inlineWorker();
    this.clock.onmessage = ({ data }) => {
      this.tick(data);
    };
  }
  remain(count, elapsed) {
    let remained = Math.abs(count - elapsed);
    let min = Math.floor(remained / 6e4);
    let sec = Math.floor(remained % 6e4 / 1e3);
    let minStr = min < 10 ? `0${min}` : min.toString();
    let secStr = sec < 10 ? `0${sec}` : sec.toString();
    let sign = elapsed > count ? "-" : "";
    return {
      millis: remained,
      human: `${sign}${minStr} : ${secStr}`
    };
  }
  toMillis(minutes) {
    return minutes * 60 * 1e3;
  }
  tick(t) {
    let timeup = false;
    let pause = false;
    this.update((s2) => {
      if (s2.running) {
        const timeWasUp = s2.elapsed >= s2.count;
        s2.elapsed += t;
        if (s2.elapsed >= s2.count && !s2.continueAfterZero) {
          s2.elapsed = s2.count;
        }
        timeup = !timeWasUp && s2.elapsed >= s2.count;
      } else {
        pause = true;
      }
      return s2;
    });
    if (!pause && timeup) {
      this.timeup();
    }
  }
  timeup() {
    let autostart = false;
    this.update((state) => {
      this.notify(state);
      if (!state.continueAfterZero) {
        const ctx = this.createLogContext(state);
        this.processLog(ctx);
        autostart = state.autostart;
        return this.endSession(state);
      } else {
        return state;
      }
    });
    if (autostart) {
      this.start();
    }
  }
  createLogContext(s2) {
    var _a, _b, _c, _d, _e, _f, _g;
    let state = { ...s2 };
    let task = ((_a = this.plugin.tracker) == null ? void 0 : _a.task) ? { ...this.plugin.tracker.task } : { ...DEFAULT_TASK };
    if (!task.path) {
      task.path = (_d = (_c = (_b = this.plugin.tracker) == null ? void 0 : _b.file) == null ? void 0 : _c.path) != null ? _d : "";
      task.fileName = (_g = (_f = (_e = this.plugin.tracker) == null ? void 0 : _e.file) == null ? void 0 : _f.name) != null ? _g : "";
    }
    return { ...state, task };
  }
  async processLog(ctx) {
    var _a;
    if (ctx.mode == "WORK") {
      await ((_a = this.plugin.tracker) == null ? void 0 : _a.updateActual());
    }
    await this.logger.log(ctx);
  }
  start() {
    this.update((s2) => {
      let now2 = new Date().getTime();
      if (!s2.inSession) {
        s2.elapsed = 0;
        s2.duration = s2.mode === "WORK" ? s2.workLen : s2.breakLen;
        s2.count = s2.duration * 60 * 1e3;
        s2.startTime = now2;
      }
      s2.inSession = true;
      s2.running = true;
      this.clock.postMessage({
        start: true,
        lowFps: this.plugin.getSettings().lowFps
      });
      return s2;
    });
  }
  endSession(state) {
    if (state.breakLen == 0) {
      state.mode = "WORK";
    } else {
      state.mode = state.mode == "WORK" ? "BREAK" : "WORK";
    }
    state.duration = state.mode == "WORK" ? state.workLen : state.breakLen;
    state.count = state.duration * 60 * 1e3;
    state.inSession = false;
    state.running = false;
    this.clock.postMessage({
      start: false,
      lowFps: this.plugin.getSettings().lowFps
    });
    state.startTime = null;
    state.elapsed = 0;
    return state;
  }
  async notify(state) {
    const ctx = this.createLogContext(state);
    const logFile = await this.logger.resolveLogFile(ctx);
    const emoji = state.mode == "WORK" ? "\u{1F345}" : "\u{1F964}";
    const text2 = `${emoji} You have been ${state.mode === "WORK" ? "working" : "breaking"} for ${state.duration} minutes.`;
    if (this.plugin.getSettings().useSystemNotification) {
      const Notification = require("electron").remote.Notification;
      const sysNotification = new Notification({
        title: "Pomodoro Timer",
        body: text2,
        silent: true
      });
      sysNotification.on("click", () => {
        if (logFile) {
          this.plugin.app.workspace.getLeaf("split").openFile(logFile);
        }
        sysNotification.close();
      });
      sysNotification.show();
    } else {
      let fragment = new DocumentFragment();
      let span = fragment.createEl("span");
      span.setText(`${text2}`);
      fragment.addEventListener("click", () => {
        if (logFile) {
          this.plugin.app.workspace.getLeaf("split").openFile(logFile);
        }
      });
      new import_obsidian7.Notice(fragment);
    }
    if (this.plugin.getSettings().notificationSound) {
      this.playAudio();
    }
  }
  pause() {
    this.update((state) => {
      state.running = false;
      this.clock.postMessage({
        start: false,
        lowFps: this.plugin.getSettings().lowFps
      });
      return state;
    });
  }
  reset() {
    this.update((state) => {
      if (state.elapsed > 0) {
        this.logger.log(this.createLogContext(state));
      }
      state.duration = state.mode == "WORK" ? state.workLen : state.breakLen;
      state.count = state.duration * 60 * 1e3;
      state.inSession = false;
      state.running = false;
      if (!this.plugin.tracker.pinned) {
        this.plugin.tracker.clear();
      }
      this.clock.postMessage({
        start: false,
        lowFps: this.plugin.getSettings().lowFps
      });
      state.startTime = null;
      state.elapsed = 0;
      return state;
    });
  }
  toggleMode(callback) {
    this.update((s2) => {
      let updated = this.endSession(s2);
      if (callback) {
        callback(updated);
      }
      return updated;
    });
  }
  toggleTimer() {
    this.state.running ? this.pause() : this.start();
  }
  playAudio() {
    let audio = _Timer.DEFAULT_NOTIFICATION_AUDIO;
    let customSound = this.plugin.getSettings().customSound;
    if (customSound) {
      const soundFile = this.plugin.app.vault.getAbstractFileByPath(customSound);
      if (soundFile && soundFile instanceof import_obsidian7.TFile) {
        const soundSrc = this.plugin.app.vault.getResourcePath(soundFile);
        audio = new Audio(soundSrc);
      }
    }
    audio.play();
  }
  setupTimer() {
    this.update((state) => {
      const { workLen, breakLen, autostart } = this.plugin.getSettings();
      state.workLen = workLen;
      state.breakLen = breakLen;
      state.autostart = autostart;
      if (!state.running && !state.inSession) {
        state.duration = state.mode == "WORK" ? state.workLen : state.breakLen;
        state.count = state.duration * 60 * 1e3;
      }
      return state;
    });
  }
  destroy() {
    var _a;
    this.pause();
    (_a = this.clock) == null ? void 0 : _a.terminate();
    for (let unsub of this.unsubscribers) {
      unsub();
    }
  }
};
var Timer = _Timer;
Timer.DEFAULT_NOTIFICATION_AUDIO = new Audio(Notification_default);

// src/StatusBarComponent.svelte
function add_css5(target) {
  append_styles(target, "svelte-1azmbrd", ".item-icon.svelte-1azmbrd{padding-top:0}.st-timer.svelte-1azmbrd{display:inline-flex;align-items:center}");
}
function create_if_block3(ctx) {
  let span1;
  let span0;
  let t0;
  let t1_value = (
    /*$store*/
    ctx[2].remained.human + ""
  );
  let t1;
  let mounted;
  let dispose;
  function select_block_type(ctx2, dirty) {
    if (
      /*$store*/
      ctx2[2].running
    )
      return create_if_block_13;
    return create_else_block3;
  }
  let current_block_type = select_block_type(ctx, -1);
  let if_block = current_block_type(ctx);
  return {
    c() {
      span1 = element("span");
      span0 = element("span");
      if_block.c();
      t0 = space();
      t1 = text(t1_value);
      set_style(span0, "margin-right", "3px");
      attr(span0, "class", "item-icon svelte-1azmbrd");
      attr(span1, "class", "st-timer svelte-1azmbrd");
    },
    m(target, anchor) {
      insert(target, span1, anchor);
      append(span1, span0);
      if_block.m(span0, null);
      append(span1, t0);
      append(span1, t1);
      ctx[7](span1);
      if (!mounted) {
        dispose = [
          listen(
            span1,
            "click",
            /*toggleTimer*/
            ctx[4]
          ),
          listen(
            span1,
            "contextmenu",
            /*ctxMenu*/
            ctx[5]
          )
        ];
        mounted = true;
      }
    },
    p(ctx2, dirty) {
      if (current_block_type !== (current_block_type = select_block_type(ctx2, dirty))) {
        if_block.d(1);
        if_block = current_block_type(ctx2);
        if (if_block) {
          if_block.c();
          if_block.m(span0, null);
        }
      }
      if (dirty & /*$store*/
      4 && t1_value !== (t1_value = /*$store*/
      ctx2[2].remained.human + ""))
        set_data(t1, t1_value);
    },
    d(detaching) {
      if (detaching) {
        detach(span1);
      }
      if_block.d();
      ctx[7](null);
      mounted = false;
      run_all(dispose);
    }
  };
}
function create_else_block3(ctx) {
  let svg;
  let path0;
  let path1;
  let path2;
  let path3;
  let path4;
  return {
    c() {
      svg = svg_element("svg");
      path0 = svg_element("path");
      path1 = svg_element("path");
      path2 = svg_element("path");
      path3 = svg_element("path");
      path4 = svg_element("path");
      attr(path0, "d", "M10 2h4");
      attr(path1, "d", "M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7");
      attr(path2, "d", "M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2");
      attr(path3, "d", "m2 2 20 20");
      attr(path4, "d", "M12 12v-2");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "16");
      attr(svg, "height", "16");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-timer-off");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, path0);
      append(svg, path1);
      append(svg, path2);
      append(svg, path3);
      append(svg, path4);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_if_block_13(ctx) {
  let svg;
  let line0;
  let line1;
  let circle;
  return {
    c() {
      svg = svg_element("svg");
      line0 = svg_element("line");
      line1 = svg_element("line");
      circle = svg_element("circle");
      attr(line0, "x1", "10");
      attr(line0, "x2", "14");
      attr(line0, "y1", "2");
      attr(line0, "y2", "2");
      attr(line1, "x1", "12");
      attr(line1, "x2", "15");
      attr(line1, "y1", "14");
      attr(line1, "y2", "11");
      attr(circle, "cx", "12");
      attr(circle, "cy", "14");
      attr(circle, "r", "8");
      attr(svg, "xmlns", "http://www.w3.org/2000/svg");
      attr(svg, "width", "16");
      attr(svg, "height", "16");
      attr(svg, "viewBox", "0 0 24 24");
      attr(svg, "fill", "none");
      attr(svg, "stroke", "currentColor");
      attr(svg, "stroke-width", "2");
      attr(svg, "stroke-linecap", "round");
      attr(svg, "stroke-linejoin", "round");
      attr(svg, "class", "lucide lucide-timer");
    },
    m(target, anchor) {
      insert(target, svg, anchor);
      append(svg, line0);
      append(svg, line1);
      append(svg, circle);
    },
    d(detaching) {
      if (detaching) {
        detach(svg);
      }
    }
  };
}
function create_fragment5(ctx) {
  let if_block_anchor;
  let if_block = (
    /*$settings*/
    ctx[3].useStatusBarTimer && create_if_block3(ctx)
  );
  return {
    c() {
      if (if_block)
        if_block.c();
      if_block_anchor = empty();
    },
    m(target, anchor) {
      if (if_block)
        if_block.m(target, anchor);
      insert(target, if_block_anchor, anchor);
    },
    p(ctx2, [dirty]) {
      if (
        /*$settings*/
        ctx2[3].useStatusBarTimer
      ) {
        if (if_block) {
          if_block.p(ctx2, dirty);
        } else {
          if_block = create_if_block3(ctx2);
          if_block.c();
          if_block.m(if_block_anchor.parentNode, if_block_anchor);
        }
      } else if (if_block) {
        if_block.d(1);
        if_block = null;
      }
    },
    i: noop,
    o: noop,
    d(detaching) {
      if (detaching) {
        detach(if_block_anchor);
      }
      if (if_block)
        if_block.d(detaching);
    }
  };
}
function instance5($$self, $$props, $$invalidate) {
  let $settings;
  let $store, $$unsubscribe_store = noop, $$subscribe_store = () => ($$unsubscribe_store(), $$unsubscribe_store = subscribe(store, ($$value) => $$invalidate(2, $store = $$value)), store);
  component_subscribe($$self, settings, ($$value) => $$invalidate(3, $settings = $$value));
  $$self.$$.on_destroy.push(() => $$unsubscribe_store());
  let { store } = $$props;
  $$subscribe_store();
  let statusbar;
  let mode;
  const toggleTimer = () => {
    store.toggleTimer();
  };
  const ctxMenu = (e) => {
    const menu = new import_obsidian8.Menu();
    menu.addItem((item) => {
      const p = $store.running ? "Pause" : $store.inSession ? "Resume" : "Start";
      item.setTitle(p).onClick(() => {
        store.toggleTimer();
      });
    });
    menu.addItem((item) => {
      item.setTitle("Reset").onClick(() => {
        store.reset();
      });
    });
    menu.addItem((item) => {
      const mode2 = `Switch ${$store.mode === "WORK" ? "Break" : "Work"} `;
      item.setTitle(mode2);
      item.onClick(() => {
        store.toggleMode();
      });
    });
    menu.addSeparator();
    menu.addItem((item) => {
      item.setTitle("Auto-start");
      item.setChecked($settings.autostart);
      item.onClick(() => {
        settings.update((s2) => {
          s2.autostart = !s2.autostart;
          return s2;
        });
      });
    });
    menu.addItem((item) => {
      item.setTitle("Continue After Zero");
      item.setChecked($settings.continueAfterZero);
      item.onClick(() => {
        settings.update((s2) => {
          s2.continueAfterZero = !s2.continueAfterZero;
          return s2;
        });
      });
    });
    menu.addItem((item) => {
      item.setTitle("Sound");
      item.setChecked($settings.notificationSound);
      item.onClick(() => {
        settings.update((s2) => {
          s2.notificationSound = !s2.notificationSound;
          return s2;
        });
      });
    });
    menu.showAtMouseEvent(e);
  };
  import_obsidian8.setTooltip;
  function span1_binding($$value) {
    binding_callbacks[$$value ? "unshift" : "push"](() => {
      statusbar = $$value;
      $$invalidate(1, statusbar);
    });
  }
  $$self.$$set = ($$props2) => {
    if ("store" in $$props2)
      $$subscribe_store($$invalidate(0, store = $$props2.store));
  };
  $$self.$$.update = () => {
    if ($$self.$$.dirty & /*statusbar, mode, $store*/
    70) {
      $: {
        if (statusbar && mode !== $store.mode) {
          $$invalidate(6, mode = $store.mode);
          const tooltip = mode === "WORK" ? "Work" : "Break";
          (0, import_obsidian8.setTooltip)(statusbar, tooltip, { delay: 300, placement: "top" });
        }
      }
    }
  };
  return [store, statusbar, $store, $settings, toggleTimer, ctxMenu, mode, span1_binding];
}
var StatusBarComponent = class extends SvelteComponent {
  constructor(options) {
    super();
    init(this, options, instance5, create_fragment5, safe_not_equal, { store: 0 }, add_css5);
  }
};
var StatusBarComponent_default = StatusBarComponent;

// src/TaskTracker.ts
var import_obsidian9 = require("obsidian");
var DEFAULT_TRACKER_STATE = {
  pinned: false
};
var TaskTracker = class {
  constructor(plugin) {
    this.unsubscribers = [];
    this.openTask = (event, task) => {
      let file = this.plugin.app.vault.getAbstractFileByPath(task.path);
      if (file && file instanceof import_obsidian9.TFile && task.line >= 0) {
        const leaf = this.plugin.app.workspace.getLeaf(
          import_obsidian9.Keymap.isModEvent(event)
        );
        leaf.openFile(file, { eState: { line: task.line } });
      }
    };
    this.plugin = plugin;
    this.state = DEFAULT_TRACKER_STATE;
    this.store = writable(this.state);
    this.subscribe = this.store.subscribe;
    this.unsubscribers.push(
      this.store.subscribe((state) => {
        this.state = state;
      })
    );
    plugin.registerEvent(
      //loadtasks on file change
      plugin.app.workspace.on("active-leaf-change", () => {
        let file = this.plugin.app.workspace.getActiveFile();
        if (!this.state.pinned) {
          this.store.update((state) => {
            var _a;
            if (((_a = state.file) == null ? void 0 : _a.path) !== (file == null ? void 0 : file.path)) {
              state.task = void 0;
            }
            state.file = file != null ? file : state.file;
            return state;
          });
        }
      })
    );
    plugin.app.workspace.onLayoutReady(() => {
      let file = this.plugin.app.workspace.getActiveFile();
      this.store.update((state) => {
        state.file = file != null ? file : state.file;
        return state;
      });
    });
  }
  get task() {
    return this.state.task;
  }
  get file() {
    return this.state.file;
  }
  togglePinned() {
    this.store.update((state) => {
      state.pinned = !state.pinned;
      return state;
    });
  }
  async active(task) {
    await this.ensureBlockId(task);
    this.store.update((state) => {
      state.task = task;
      return state;
    });
  }
  setTaskName(name) {
    this.store.update((state) => {
      if (state.task) {
        state.task.name = name;
      }
      return state;
    });
  }
  async ensureBlockId(task) {
    let file = this.plugin.app.vault.getAbstractFileByPath(task.path);
    if (file && file instanceof import_obsidian9.TFile) {
      const f = file;
      if (f.extension === "md") {
        let content = await this.plugin.app.vault.read(f);
        let lines = content.split("\n");
        if (lines.length > task.line) {
          let line = lines[task.line];
          if (task.blockLink) {
            if (!line.endsWith(task.blockLink)) {
              lines[task.line] += `${task.blockLink}`;
              this.plugin.app.vault.modify(f, lines.join("\n"));
              return;
            }
          } else {
            let blockId = this.createBlockId();
            task.blockLink = blockId;
            lines[task.line] += `${blockId}`;
            this.plugin.app.vault.modify(f, lines.join("\n"));
          }
        }
      }
    }
  }
  createBlockId() {
    return ` ^${Math.random().toString(36).substring(2, 6)}`;
  }
  clear() {
    this.store.update((state) => {
      state.task = void 0;
      return state;
    });
  }
  openFile(event) {
    if (this.state.file) {
      const leaf = this.plugin.app.workspace.getLeaf(
        import_obsidian9.Keymap.isModEvent(event)
      );
      leaf.openFile(this.state.file);
    }
  }
  get pinned() {
    return this.state.pinned;
  }
  finish() {
  }
  destory() {
    for (let unsub of this.unsubscribers) {
      unsub();
    }
  }
  sync(task) {
    var _a;
    if (((_a = this.state.task) == null ? void 0 : _a.blockLink) && this.state.task.blockLink === task.blockLink) {
      this.store.update((state) => {
        if (state.task) {
          let name = state.task.name;
          state.task = { ...task, name };
        }
        return state;
      });
    }
  }
  async updateActual() {
    if (this.plugin.getSettings().enableTaskTracking && this.task && this.task.blockLink) {
      let file = this.plugin.app.vault.getAbstractFileByPath(
        this.task.path
      );
      if (file && file instanceof import_obsidian9.TFile) {
        let f = file;
        this.store.update((state) => {
          if (state.task) {
            if (state.task.actual >= 0) {
              state.task.actual += 1;
            } else {
              state.task.actual = 1;
            }
          }
          return state;
        });
        await this.incrTaskActual(this.task.blockLink, f);
      }
    }
  }
  async incrTaskActual(blockLink, file) {
    var _a;
    const format = this.plugin.getSettings().taskFormat;
    if (file.extension !== "md") {
      return;
    }
    let metadata = this.plugin.app.metadataCache.getFileCache(file);
    let content = await this.plugin.app.vault.read(file);
    if (!content || !metadata) {
      return;
    }
    const lines = content.split("\n");
    for (let rawElement of metadata.listItems || []) {
      if (rawElement.task) {
        let lineNr = rawElement.position.start.line;
        let line = lines[lineNr];
        const components = extractTaskComponents(line);
        if (!components) {
          continue;
        }
        if (components.blockLink === blockLink) {
          const match = components.body.match(POMODORO_REGEX);
          if (match !== null) {
            let pomodoros = match[1];
            let [actual, expected] = pomodoros.split("/");
            actual = actual || "0";
            let text2 = `\u{1F345}:: ${parseInt(actual) + 1}`;
            if (expected !== void 0) {
              text2 += `/${expected.trim()}`;
            }
            line = line.replace(/🍅:: *(\d* *\/? *\d* *)/, text2).trim();
          } else {
            let detail = DESERIALIZERS[format].deserialize(
              components.body
            );
            line = line.replace(
              detail.description,
              `${detail.description} [\u{1F345}:: 1]`
            );
          }
          lines[lineNr] = line;
          await this.plugin.app.vault.modify(file, lines.join("\n"));
          this.plugin.app.metadataCache.trigger(
            "changed",
            file,
            content,
            metadata
          );
          (_a = this.plugin.app.workspace.getActiveViewOfType(import_obsidian9.MarkdownView)) == null ? void 0 : _a.load();
          break;
        }
      }
    }
  }
};

// src/main.ts
var PomodoroTimerPlugin = class extends import_obsidian10.Plugin {
  async onload() {
    const settings2 = await this.loadData();
    this.settingTab = new PomodoroSettings(this, settings2);
    this.addSettingTab(this.settingTab);
    this.tracker = new TaskTracker(this);
    this.timer = new Timer(this);
    this.tasks = new Tasks(this);
    this.registerView(VIEW_TYPE_TIMER, (leaf) => new TimerView(this, leaf));
    this.addRibbonIcon("timer", "Toggle timer panel", () => {
      let { workspace } = this.app;
      let leaves = workspace.getLeavesOfType(VIEW_TYPE_TIMER);
      if (leaves.length > 0) {
        workspace.detachLeavesOfType(VIEW_TYPE_TIMER);
      } else {
        this.activateView();
      }
    });
    const status = this.addStatusBarItem();
    status.className = `${status.className} mod-clickable`;
    new StatusBarComponent_default({ target: status, props: { store: this.timer } });
    this.addCommand({
      id: "toggle-timer",
      name: "Toggle timer",
      callback: () => {
        var _a;
        (_a = this.timer) == null ? void 0 : _a.toggleTimer();
      }
    });
    this.addCommand({
      id: "toggle-timer-panel",
      name: "Toggle timer panel",
      callback: () => {
        let { workspace } = this.app;
        let leaves = workspace.getLeavesOfType(VIEW_TYPE_TIMER);
        if (leaves.length > 0) {
          workspace.detachLeavesOfType(VIEW_TYPE_TIMER);
        } else {
          this.activateView();
        }
      }
    });
    this.addCommand({
      id: "reset-timer",
      name: "Reset timer",
      callback: () => {
        var _a;
        (_a = this.timer) == null ? void 0 : _a.reset();
        new import_obsidian10.Notice("Timer reset");
      }
    });
    this.addCommand({
      id: "toggle-mode",
      name: "Toggle timer mode",
      callback: () => {
        var _a;
        (_a = this.timer) == null ? void 0 : _a.toggleMode((t) => {
          new import_obsidian10.Notice(`Timer mode: ${t.mode}`);
        });
      }
    });
  }
  getSettings() {
    var _a;
    return ((_a = this.settingTab) == null ? void 0 : _a.getSettings()) || PomodoroSettings.DEFAULT_SETTINGS;
  }
  onunload() {
    var _a, _b, _c, _d;
    (_a = this.settingTab) == null ? void 0 : _a.unload();
    (_b = this.timer) == null ? void 0 : _b.destroy();
    (_c = this.tasks) == null ? void 0 : _c.destroy();
    (_d = this.tracker) == null ? void 0 : _d.destory();
  }
  async activateView() {
    let { workspace } = this.app;
    let leaf = null;
    let leaves = workspace.getLeavesOfType(VIEW_TYPE_TIMER);
    if (leaves.length > 0) {
      leaf = leaves[0];
    } else {
      leaf = workspace.getRightLeaf(false);
      await leaf.setViewState({
        type: VIEW_TYPE_TIMER,
        active: true
      });
    }
    workspace.revealLeaf(leaf);
  }
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibm9kZV9tb2R1bGVzL29ic2lkaWFuLWRhaWx5LW5vdGVzLWludGVyZmFjZS9kaXN0L21haW4uanMiLCAic3JjL21haW4udHMiLCAic3JjL1RpbWVyVmlldy50cyIsICJub2RlX21vZHVsZXMvc3ZlbHRlL3NyYy9ydW50aW1lL2ludGVybmFsL3V0aWxzLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3J1bnRpbWUvaW50ZXJuYWwvZ2xvYmFscy5qcyIsICJub2RlX21vZHVsZXMvc3ZlbHRlL3NyYy9ydW50aW1lL2ludGVybmFsL1Jlc2l6ZU9ic2VydmVyU2luZ2xldG9uLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3J1bnRpbWUvaW50ZXJuYWwvZG9tLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3J1bnRpbWUvaW50ZXJuYWwvbGlmZWN5Y2xlLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3J1bnRpbWUvaW50ZXJuYWwvc2NoZWR1bGVyLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3J1bnRpbWUvaW50ZXJuYWwvdHJhbnNpdGlvbnMuanMiLCAibm9kZV9tb2R1bGVzL3N2ZWx0ZS9zcmMvcnVudGltZS9pbnRlcm5hbC9lYWNoLmpzIiwgIm5vZGVfbW9kdWxlcy9zdmVsdGUvc3JjL3NoYXJlZC9ib29sZWFuX2F0dHJpYnV0ZXMuanMiLCAibm9kZV9tb2R1bGVzL3N2ZWx0ZS9zcmMvcnVudGltZS9pbnRlcm5hbC9Db21wb25lbnQuanMiLCAibm9kZV9tb2R1bGVzL3N2ZWx0ZS9zcmMvc2hhcmVkL3ZlcnNpb24uanMiLCAibm9kZV9tb2R1bGVzL3N2ZWx0ZS9zcmMvcnVudGltZS9pbnRlcm5hbC9kaXNjbG9zZS12ZXJzaW9uL2luZGV4LmpzIiwgInNyYy9UYXNrSXRlbUNvbXBvbmVudC5zdmVsdGUiLCAic3JjL3V0aWxzLnRzIiwgInNyYy9zZXJpYWxpemVyL1Rhc2tNb2RlbHMudHMiLCAibm9kZV9tb2R1bGVzL3N2ZWx0ZS9zcmMvcnVudGltZS9zdG9yZS9pbmRleC5qcyIsICJzcmMvc2VyaWFsaXplci9EZWZhdWx0VGFza1NlcmlhbGl6ZXIudHMiLCAic3JjL3NlcmlhbGl6ZXIvRGF0YXZpZXdUYXNrU2VyaWFsaXplci50cyIsICJzcmMvc2VyaWFsaXplci9pbmRleC50cyIsICJzcmMvVGFza3MudHMiLCAic3JjL1NldHRpbmdzLnRzIiwgInNyYy9zdG9yZXMudHMiLCAic3JjL1Rhc2tzQ29tcG9uZW50LnN2ZWx0ZSIsICJzcmMvVGltZXJTZXR0aW5nc0NvbXBvbmVudC5zdmVsdGUiLCAic3JjL1RpbWVyVmlld0NvbXBvbmVudC5zdmVsdGUiLCAic3JjL1N0YXR1c0JhckNvbXBvbmVudC5zdmVsdGUiLCAic3JjL2Nsb2NrLndvcmtlci50cyIsICJzcmMvVGltZXIudHMiLCAic3JjL0xvZ2dlci50cyIsICJzcmMvTm90aWZpY2F0aW9uLnRzIiwgInNyYy9UYXNrVHJhY2tlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiJ3VzZSBzdHJpY3QnO1xuXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xuXG52YXIgb2JzaWRpYW4gPSByZXF1aXJlKCdvYnNpZGlhbicpO1xuXG5jb25zdCBERUZBVUxUX0RBSUxZX05PVEVfRk9STUFUID0gXCJZWVlZLU1NLUREXCI7XG5jb25zdCBERUZBVUxUX1dFRUtMWV9OT1RFX0ZPUk1BVCA9IFwiZ2dnZy1bV113d1wiO1xuY29uc3QgREVGQVVMVF9NT05USExZX05PVEVfRk9STUFUID0gXCJZWVlZLU1NXCI7XG5jb25zdCBERUZBVUxUX1FVQVJURVJMWV9OT1RFX0ZPUk1BVCA9IFwiWVlZWS1bUV1RXCI7XG5jb25zdCBERUZBVUxUX1lFQVJMWV9OT1RFX0ZPUk1BVCA9IFwiWVlZWVwiO1xuXG5mdW5jdGlvbiBzaG91bGRVc2VQZXJpb2RpY05vdGVzU2V0dGluZ3MocGVyaW9kaWNpdHkpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBlcmlvZGljTm90ZXMgPSB3aW5kb3cuYXBwLnBsdWdpbnMuZ2V0UGx1Z2luKFwicGVyaW9kaWMtbm90ZXNcIik7XG4gICAgcmV0dXJuIHBlcmlvZGljTm90ZXMgJiYgcGVyaW9kaWNOb3Rlcy5zZXR0aW5ncz8uW3BlcmlvZGljaXR5XT8uZW5hYmxlZDtcbn1cbi8qKlxuICogUmVhZCB0aGUgdXNlciBzZXR0aW5ncyBmb3IgdGhlIGBkYWlseS1ub3Rlc2AgcGx1Z2luXG4gKiB0byBrZWVwIGJlaGF2aW9yIG9mIGNyZWF0aW5nIGEgbmV3IG5vdGUgaW4tc3luYy5cbiAqL1xuZnVuY3Rpb24gZ2V0RGFpbHlOb3RlU2V0dGluZ3MoKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnlcbiAgICAgICAgY29uc3QgeyBpbnRlcm5hbFBsdWdpbnMsIHBsdWdpbnMgfSA9IHdpbmRvdy5hcHA7XG4gICAgICAgIGlmIChzaG91bGRVc2VQZXJpb2RpY05vdGVzU2V0dGluZ3MoXCJkYWlseVwiKSkge1xuICAgICAgICAgICAgY29uc3QgeyBmb3JtYXQsIGZvbGRlciwgdGVtcGxhdGUgfSA9IHBsdWdpbnMuZ2V0UGx1Z2luKFwicGVyaW9kaWMtbm90ZXNcIik/LnNldHRpbmdzPy5kYWlseSB8fCB7fTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgZm9ybWF0OiBmb3JtYXQgfHwgREVGQVVMVF9EQUlMWV9OT1RFX0ZPUk1BVCxcbiAgICAgICAgICAgICAgICBmb2xkZXI6IGZvbGRlcj8udHJpbSgpIHx8IFwiXCIsXG4gICAgICAgICAgICAgICAgdGVtcGxhdGU6IHRlbXBsYXRlPy50cmltKCkgfHwgXCJcIixcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgeyBmb2xkZXIsIGZvcm1hdCwgdGVtcGxhdGUgfSA9IGludGVybmFsUGx1Z2lucy5nZXRQbHVnaW5CeUlkKFwiZGFpbHktbm90ZXNcIik/Lmluc3RhbmNlPy5vcHRpb25zIHx8IHt9O1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgZm9ybWF0OiBmb3JtYXQgfHwgREVGQVVMVF9EQUlMWV9OT1RFX0ZPUk1BVCxcbiAgICAgICAgICAgIGZvbGRlcjogZm9sZGVyPy50cmltKCkgfHwgXCJcIixcbiAgICAgICAgICAgIHRlbXBsYXRlOiB0ZW1wbGF0ZT8udHJpbSgpIHx8IFwiXCIsXG4gICAgICAgIH07XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5pbmZvKFwiTm8gY3VzdG9tIGRhaWx5IG5vdGUgc2V0dGluZ3MgZm91bmQhXCIsIGVycik7XG4gICAgfVxufVxuLyoqXG4gKiBSZWFkIHRoZSB1c2VyIHNldHRpbmdzIGZvciB0aGUgYHdlZWtseS1ub3Rlc2AgcGx1Z2luXG4gKiB0byBrZWVwIGJlaGF2aW9yIG9mIGNyZWF0aW5nIGEgbmV3IG5vdGUgaW4tc3luYy5cbiAqL1xuZnVuY3Rpb24gZ2V0V2Vla2x5Tm90ZVNldHRpbmdzKCkge1xuICAgIHRyeSB7XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG4gICAgICAgIGNvbnN0IHBsdWdpbk1hbmFnZXIgPSB3aW5kb3cuYXBwLnBsdWdpbnM7XG4gICAgICAgIGNvbnN0IGNhbGVuZGFyU2V0dGluZ3MgPSBwbHVnaW5NYW5hZ2VyLmdldFBsdWdpbihcImNhbGVuZGFyXCIpPy5vcHRpb25zO1xuICAgICAgICBjb25zdCBwZXJpb2RpY05vdGVzU2V0dGluZ3MgPSBwbHVnaW5NYW5hZ2VyLmdldFBsdWdpbihcInBlcmlvZGljLW5vdGVzXCIpPy5zZXR0aW5ncz8ud2Vla2x5O1xuICAgICAgICBpZiAoc2hvdWxkVXNlUGVyaW9kaWNOb3Rlc1NldHRpbmdzKFwid2Vla2x5XCIpKSB7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIGZvcm1hdDogcGVyaW9kaWNOb3Rlc1NldHRpbmdzLmZvcm1hdCB8fCBERUZBVUxUX1dFRUtMWV9OT1RFX0ZPUk1BVCxcbiAgICAgICAgICAgICAgICBmb2xkZXI6IHBlcmlvZGljTm90ZXNTZXR0aW5ncy5mb2xkZXI/LnRyaW0oKSB8fCBcIlwiLFxuICAgICAgICAgICAgICAgIHRlbXBsYXRlOiBwZXJpb2RpY05vdGVzU2V0dGluZ3MudGVtcGxhdGU/LnRyaW0oKSB8fCBcIlwiLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBzZXR0aW5ncyA9IGNhbGVuZGFyU2V0dGluZ3MgfHwge307XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBmb3JtYXQ6IHNldHRpbmdzLndlZWtseU5vdGVGb3JtYXQgfHwgREVGQVVMVF9XRUVLTFlfTk9URV9GT1JNQVQsXG4gICAgICAgICAgICBmb2xkZXI6IHNldHRpbmdzLndlZWtseU5vdGVGb2xkZXI/LnRyaW0oKSB8fCBcIlwiLFxuICAgICAgICAgICAgdGVtcGxhdGU6IHNldHRpbmdzLndlZWtseU5vdGVUZW1wbGF0ZT8udHJpbSgpIHx8IFwiXCIsXG4gICAgICAgIH07XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5pbmZvKFwiTm8gY3VzdG9tIHdlZWtseSBub3RlIHNldHRpbmdzIGZvdW5kIVwiLCBlcnIpO1xuICAgIH1cbn1cbi8qKlxuICogUmVhZCB0aGUgdXNlciBzZXR0aW5ncyBmb3IgdGhlIGBwZXJpb2RpYy1ub3Rlc2AgcGx1Z2luXG4gKiB0byBrZWVwIGJlaGF2aW9yIG9mIGNyZWF0aW5nIGEgbmV3IG5vdGUgaW4tc3luYy5cbiAqL1xuZnVuY3Rpb24gZ2V0TW9udGhseU5vdGVTZXR0aW5ncygpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBsdWdpbk1hbmFnZXIgPSB3aW5kb3cuYXBwLnBsdWdpbnM7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgc2V0dGluZ3MgPSAoc2hvdWxkVXNlUGVyaW9kaWNOb3Rlc1NldHRpbmdzKFwibW9udGhseVwiKSAmJlxuICAgICAgICAgICAgcGx1Z2luTWFuYWdlci5nZXRQbHVnaW4oXCJwZXJpb2RpYy1ub3Rlc1wiKT8uc2V0dGluZ3M/Lm1vbnRobHkpIHx8XG4gICAgICAgICAgICB7fTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGZvcm1hdDogc2V0dGluZ3MuZm9ybWF0IHx8IERFRkFVTFRfTU9OVEhMWV9OT1RFX0ZPUk1BVCxcbiAgICAgICAgICAgIGZvbGRlcjogc2V0dGluZ3MuZm9sZGVyPy50cmltKCkgfHwgXCJcIixcbiAgICAgICAgICAgIHRlbXBsYXRlOiBzZXR0aW5ncy50ZW1wbGF0ZT8udHJpbSgpIHx8IFwiXCIsXG4gICAgICAgIH07XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5pbmZvKFwiTm8gY3VzdG9tIG1vbnRobHkgbm90ZSBzZXR0aW5ncyBmb3VuZCFcIiwgZXJyKTtcbiAgICB9XG59XG4vKipcbiAqIFJlYWQgdGhlIHVzZXIgc2V0dGluZ3MgZm9yIHRoZSBgcGVyaW9kaWMtbm90ZXNgIHBsdWdpblxuICogdG8ga2VlcCBiZWhhdmlvciBvZiBjcmVhdGluZyBhIG5ldyBub3RlIGluLXN5bmMuXG4gKi9cbmZ1bmN0aW9uIGdldFF1YXJ0ZXJseU5vdGVTZXR0aW5ncygpIHtcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBsdWdpbk1hbmFnZXIgPSB3aW5kb3cuYXBwLnBsdWdpbnM7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3Qgc2V0dGluZ3MgPSAoc2hvdWxkVXNlUGVyaW9kaWNOb3Rlc1NldHRpbmdzKFwicXVhcnRlcmx5XCIpICYmXG4gICAgICAgICAgICBwbHVnaW5NYW5hZ2VyLmdldFBsdWdpbihcInBlcmlvZGljLW5vdGVzXCIpPy5zZXR0aW5ncz8ucXVhcnRlcmx5KSB8fFxuICAgICAgICAgICAge307XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBmb3JtYXQ6IHNldHRpbmdzLmZvcm1hdCB8fCBERUZBVUxUX1FVQVJURVJMWV9OT1RFX0ZPUk1BVCxcbiAgICAgICAgICAgIGZvbGRlcjogc2V0dGluZ3MuZm9sZGVyPy50cmltKCkgfHwgXCJcIixcbiAgICAgICAgICAgIHRlbXBsYXRlOiBzZXR0aW5ncy50ZW1wbGF0ZT8udHJpbSgpIHx8IFwiXCIsXG4gICAgICAgIH07XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5pbmZvKFwiTm8gY3VzdG9tIHF1YXJ0ZXJseSBub3RlIHNldHRpbmdzIGZvdW5kIVwiLCBlcnIpO1xuICAgIH1cbn1cbi8qKlxuICogUmVhZCB0aGUgdXNlciBzZXR0aW5ncyBmb3IgdGhlIGBwZXJpb2RpYy1ub3Rlc2AgcGx1Z2luXG4gKiB0byBrZWVwIGJlaGF2aW9yIG9mIGNyZWF0aW5nIGEgbmV3IG5vdGUgaW4tc3luYy5cbiAqL1xuZnVuY3Rpb24gZ2V0WWVhcmx5Tm90ZVNldHRpbmdzKCkge1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG4gICAgY29uc3QgcGx1Z2luTWFuYWdlciA9IHdpbmRvdy5hcHAucGx1Z2lucztcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBzZXR0aW5ncyA9IChzaG91bGRVc2VQZXJpb2RpY05vdGVzU2V0dGluZ3MoXCJ5ZWFybHlcIikgJiZcbiAgICAgICAgICAgIHBsdWdpbk1hbmFnZXIuZ2V0UGx1Z2luKFwicGVyaW9kaWMtbm90ZXNcIik/LnNldHRpbmdzPy55ZWFybHkpIHx8XG4gICAgICAgICAgICB7fTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGZvcm1hdDogc2V0dGluZ3MuZm9ybWF0IHx8IERFRkFVTFRfWUVBUkxZX05PVEVfRk9STUFULFxuICAgICAgICAgICAgZm9sZGVyOiBzZXR0aW5ncy5mb2xkZXI/LnRyaW0oKSB8fCBcIlwiLFxuICAgICAgICAgICAgdGVtcGxhdGU6IHNldHRpbmdzLnRlbXBsYXRlPy50cmltKCkgfHwgXCJcIixcbiAgICAgICAgfTtcbiAgICB9XG4gICAgY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmluZm8oXCJObyBjdXN0b20geWVhcmx5IG5vdGUgc2V0dGluZ3MgZm91bmQhXCIsIGVycik7XG4gICAgfVxufVxuXG4vLyBDcmVkaXQ6IEBjcmVhdGlvbml4L3BhdGguanNcbmZ1bmN0aW9uIGpvaW4oLi4ucGFydFNlZ21lbnRzKSB7XG4gICAgLy8gU3BsaXQgdGhlIGlucHV0cyBpbnRvIGEgbGlzdCBvZiBwYXRoIGNvbW1hbmRzLlxuICAgIGxldCBwYXJ0cyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwLCBsID0gcGFydFNlZ21lbnRzLmxlbmd0aDsgaSA8IGw7IGkrKykge1xuICAgICAgICBwYXJ0cyA9IHBhcnRzLmNvbmNhdChwYXJ0U2VnbWVudHNbaV0uc3BsaXQoXCIvXCIpKTtcbiAgICB9XG4gICAgLy8gSW50ZXJwcmV0IHRoZSBwYXRoIGNvbW1hbmRzIHRvIGdldCB0aGUgbmV3IHJlc29sdmVkIHBhdGguXG4gICAgY29uc3QgbmV3UGFydHMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMCwgbCA9IHBhcnRzLmxlbmd0aDsgaSA8IGw7IGkrKykge1xuICAgICAgICBjb25zdCBwYXJ0ID0gcGFydHNbaV07XG4gICAgICAgIC8vIFJlbW92ZSBsZWFkaW5nIGFuZCB0cmFpbGluZyBzbGFzaGVzXG4gICAgICAgIC8vIEFsc28gcmVtb3ZlIFwiLlwiIHNlZ21lbnRzXG4gICAgICAgIGlmICghcGFydCB8fCBwYXJ0ID09PSBcIi5cIilcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAvLyBQdXNoIG5ldyBwYXRoIHNlZ21lbnRzLlxuICAgICAgICBlbHNlXG4gICAgICAgICAgICBuZXdQYXJ0cy5wdXNoKHBhcnQpO1xuICAgIH1cbiAgICAvLyBQcmVzZXJ2ZSB0aGUgaW5pdGlhbCBzbGFzaCBpZiB0aGVyZSB3YXMgb25lLlxuICAgIGlmIChwYXJ0c1swXSA9PT0gXCJcIilcbiAgICAgICAgbmV3UGFydHMudW5zaGlmdChcIlwiKTtcbiAgICAvLyBUdXJuIGJhY2sgaW50byBhIHNpbmdsZSBzdHJpbmcgcGF0aC5cbiAgICByZXR1cm4gbmV3UGFydHMuam9pbihcIi9cIik7XG59XG5mdW5jdGlvbiBiYXNlbmFtZShmdWxsUGF0aCkge1xuICAgIGxldCBiYXNlID0gZnVsbFBhdGguc3Vic3RyaW5nKGZ1bGxQYXRoLmxhc3RJbmRleE9mKFwiL1wiKSArIDEpO1xuICAgIGlmIChiYXNlLmxhc3RJbmRleE9mKFwiLlwiKSAhPSAtMSlcbiAgICAgICAgYmFzZSA9IGJhc2Uuc3Vic3RyaW5nKDAsIGJhc2UubGFzdEluZGV4T2YoXCIuXCIpKTtcbiAgICByZXR1cm4gYmFzZTtcbn1cbmFzeW5jIGZ1bmN0aW9uIGVuc3VyZUZvbGRlckV4aXN0cyhwYXRoKSB7XG4gICAgY29uc3QgZGlycyA9IHBhdGgucmVwbGFjZSgvXFxcXC9nLCBcIi9cIikuc3BsaXQoXCIvXCIpO1xuICAgIGRpcnMucG9wKCk7IC8vIHJlbW92ZSBiYXNlbmFtZVxuICAgIGlmIChkaXJzLmxlbmd0aCkge1xuICAgICAgICBjb25zdCBkaXIgPSBqb2luKC4uLmRpcnMpO1xuICAgICAgICBpZiAoIXdpbmRvdy5hcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKGRpcikpIHtcbiAgICAgICAgICAgIGF3YWl0IHdpbmRvdy5hcHAudmF1bHQuY3JlYXRlRm9sZGVyKGRpcik7XG4gICAgICAgIH1cbiAgICB9XG59XG5hc3luYyBmdW5jdGlvbiBnZXROb3RlUGF0aChkaXJlY3RvcnksIGZpbGVuYW1lKSB7XG4gICAgaWYgKCFmaWxlbmFtZS5lbmRzV2l0aChcIi5tZFwiKSkge1xuICAgICAgICBmaWxlbmFtZSArPSBcIi5tZFwiO1xuICAgIH1cbiAgICBjb25zdCBwYXRoID0gb2JzaWRpYW4ubm9ybWFsaXplUGF0aChqb2luKGRpcmVjdG9yeSwgZmlsZW5hbWUpKTtcbiAgICBhd2FpdCBlbnN1cmVGb2xkZXJFeGlzdHMocGF0aCk7XG4gICAgcmV0dXJuIHBhdGg7XG59XG5hc3luYyBmdW5jdGlvbiBnZXRUZW1wbGF0ZUluZm8odGVtcGxhdGUpIHtcbiAgICBjb25zdCB7IG1ldGFkYXRhQ2FjaGUsIHZhdWx0IH0gPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHRlbXBsYXRlUGF0aCA9IG9ic2lkaWFuLm5vcm1hbGl6ZVBhdGgodGVtcGxhdGUpO1xuICAgIGlmICh0ZW1wbGF0ZVBhdGggPT09IFwiL1wiKSB7XG4gICAgICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUoW1wiXCIsIG51bGxdKTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgdGVtcGxhdGVGaWxlID0gbWV0YWRhdGFDYWNoZS5nZXRGaXJzdExpbmtwYXRoRGVzdCh0ZW1wbGF0ZVBhdGgsIFwiXCIpO1xuICAgICAgICBjb25zdCBjb250ZW50cyA9IGF3YWl0IHZhdWx0LmNhY2hlZFJlYWQodGVtcGxhdGVGaWxlKTtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnlcbiAgICAgICAgY29uc3QgSUZvbGRJbmZvID0gd2luZG93LmFwcC5mb2xkTWFuYWdlci5sb2FkKHRlbXBsYXRlRmlsZSk7XG4gICAgICAgIHJldHVybiBbY29udGVudHMsIElGb2xkSW5mb107XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihgRmFpbGVkIHRvIHJlYWQgdGhlIGRhaWx5IG5vdGUgdGVtcGxhdGUgJyR7dGVtcGxhdGVQYXRofSdgLCBlcnIpO1xuICAgICAgICBuZXcgb2JzaWRpYW4uTm90aWNlKFwiRmFpbGVkIHRvIHJlYWQgdGhlIGRhaWx5IG5vdGUgdGVtcGxhdGVcIik7XG4gICAgICAgIHJldHVybiBbXCJcIiwgbnVsbF07XG4gICAgfVxufVxuXG4vKipcbiAqIGRhdGVVSUQgaXMgYSB3YXkgb2Ygd2Vla2x5IGlkZW50aWZ5aW5nIGRhaWx5L3dlZWtseS9tb250aGx5IG5vdGVzLlxuICogVGhleSBhcmUgcHJlZml4ZWQgd2l0aCB0aGUgZ3JhbnVsYXJpdHkgdG8gYXZvaWQgYW1iaWd1aXR5LlxuICovXG5mdW5jdGlvbiBnZXREYXRlVUlEKGRhdGUsIGdyYW51bGFyaXR5ID0gXCJkYXlcIikge1xuICAgIGNvbnN0IHRzID0gZGF0ZS5jbG9uZSgpLnN0YXJ0T2YoZ3JhbnVsYXJpdHkpLmZvcm1hdCgpO1xuICAgIHJldHVybiBgJHtncmFudWxhcml0eX0tJHt0c31gO1xufVxuZnVuY3Rpb24gcmVtb3ZlRXNjYXBlZENoYXJhY3RlcnMoZm9ybWF0KSB7XG4gICAgcmV0dXJuIGZvcm1hdC5yZXBsYWNlKC9cXFtbXlxcXV0qXFxdL2csIFwiXCIpOyAvLyByZW1vdmUgZXZlcnl0aGluZyB3aXRoaW4gYnJhY2tldHNcbn1cbi8qKlxuICogWFhYOiBXaGVuIHBhcnNpbmcgZGF0ZXMgdGhhdCBjb250YWluIGJvdGggd2VlayBudW1iZXJzIGFuZCBtb250aHMsXG4gKiBNb21lbnQgY2hvc2VzIHRvIGlnbm9yZSB0aGUgd2VlayBudW1iZXJzLiBGb3IgdGhlIHdlZWsgZGF0ZVVJRCwgd2VcbiAqIHdhbnQgdGhlIG9wcG9zaXRlIGJlaGF2aW9yLiBTdHJpcCB0aGUgTU1NIGZyb20gdGhlIGZvcm1hdCB0byBwYXRjaC5cbiAqL1xuZnVuY3Rpb24gaXNGb3JtYXRBbWJpZ3VvdXMoZm9ybWF0LCBncmFudWxhcml0eSkge1xuICAgIGlmIChncmFudWxhcml0eSA9PT0gXCJ3ZWVrXCIpIHtcbiAgICAgICAgY29uc3QgY2xlYW5Gb3JtYXQgPSByZW1vdmVFc2NhcGVkQ2hhcmFjdGVycyhmb3JtYXQpO1xuICAgICAgICByZXR1cm4gKC93ezEsMn0vaS50ZXN0KGNsZWFuRm9ybWF0KSAmJlxuICAgICAgICAgICAgKC9NezEsNH0vLnRlc3QoY2xlYW5Gb3JtYXQpIHx8IC9EezEsNH0vLnRlc3QoY2xlYW5Gb3JtYXQpKSk7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbn1cbmZ1bmN0aW9uIGdldERhdGVGcm9tRmlsZShmaWxlLCBncmFudWxhcml0eSkge1xuICAgIHJldHVybiBnZXREYXRlRnJvbUZpbGVuYW1lKGZpbGUuYmFzZW5hbWUsIGdyYW51bGFyaXR5KTtcbn1cbmZ1bmN0aW9uIGdldERhdGVGcm9tUGF0aChwYXRoLCBncmFudWxhcml0eSkge1xuICAgIHJldHVybiBnZXREYXRlRnJvbUZpbGVuYW1lKGJhc2VuYW1lKHBhdGgpLCBncmFudWxhcml0eSk7XG59XG5mdW5jdGlvbiBnZXREYXRlRnJvbUZpbGVuYW1lKGZpbGVuYW1lLCBncmFudWxhcml0eSkge1xuICAgIGNvbnN0IGdldFNldHRpbmdzID0ge1xuICAgICAgICBkYXk6IGdldERhaWx5Tm90ZVNldHRpbmdzLFxuICAgICAgICB3ZWVrOiBnZXRXZWVrbHlOb3RlU2V0dGluZ3MsXG4gICAgICAgIG1vbnRoOiBnZXRNb250aGx5Tm90ZVNldHRpbmdzLFxuICAgICAgICBxdWFydGVyOiBnZXRRdWFydGVybHlOb3RlU2V0dGluZ3MsXG4gICAgICAgIHllYXI6IGdldFllYXJseU5vdGVTZXR0aW5ncyxcbiAgICB9O1xuICAgIGNvbnN0IGZvcm1hdCA9IGdldFNldHRpbmdzW2dyYW51bGFyaXR5XSgpLmZvcm1hdC5zcGxpdChcIi9cIikucG9wKCk7XG4gICAgY29uc3Qgbm90ZURhdGUgPSB3aW5kb3cubW9tZW50KGZpbGVuYW1lLCBmb3JtYXQsIHRydWUpO1xuICAgIGlmICghbm90ZURhdGUuaXNWYWxpZCgpKSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICBpZiAoaXNGb3JtYXRBbWJpZ3VvdXMoZm9ybWF0LCBncmFudWxhcml0eSkpIHtcbiAgICAgICAgaWYgKGdyYW51bGFyaXR5ID09PSBcIndlZWtcIikge1xuICAgICAgICAgICAgY29uc3QgY2xlYW5Gb3JtYXQgPSByZW1vdmVFc2NhcGVkQ2hhcmFjdGVycyhmb3JtYXQpO1xuICAgICAgICAgICAgaWYgKC93ezEsMn0vaS50ZXN0KGNsZWFuRm9ybWF0KSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB3aW5kb3cubW9tZW50KGZpbGVuYW1lLCBcbiAgICAgICAgICAgICAgICAvLyBJZiBmb3JtYXQgY29udGFpbnMgd2VlaywgcmVtb3ZlIGRheSAmIG1vbnRoIGZvcm1hdHRpbmdcbiAgICAgICAgICAgICAgICBmb3JtYXQucmVwbGFjZSgvTXsxLDR9L2csIFwiXCIpLnJlcGxhY2UoL0R7MSw0fS9nLCBcIlwiKSwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBub3RlRGF0ZTtcbn1cblxuY2xhc3MgRGFpbHlOb3Rlc0ZvbGRlck1pc3NpbmdFcnJvciBleHRlbmRzIEVycm9yIHtcbn1cbi8qKlxuICogVGhpcyBmdW5jdGlvbiBtaW1pY3MgdGhlIGJlaGF2aW9yIG9mIHRoZSBkYWlseS1ub3RlcyBwbHVnaW5cbiAqIHNvIGl0IHdpbGwgcmVwbGFjZSB7e2RhdGV9fSwge3t0aXRsZX19LCBhbmQge3t0aW1lfX0gd2l0aCB0aGVcbiAqIGZvcm1hdHRlZCB0aW1lc3RhbXAuXG4gKlxuICogTm90ZTogaXQgaGFzIGFuIGFkZGVkIGJvbnVzIHRoYXQgaXQncyBub3QgJ3RvZGF5JyBzcGVjaWZpYy5cbiAqL1xuYXN5bmMgZnVuY3Rpb24gY3JlYXRlRGFpbHlOb3RlKGRhdGUpIHtcbiAgICBjb25zdCBhcHAgPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHsgdmF1bHQgfSA9IGFwcDtcbiAgICBjb25zdCBtb21lbnQgPSB3aW5kb3cubW9tZW50O1xuICAgIGNvbnN0IHsgdGVtcGxhdGUsIGZvcm1hdCwgZm9sZGVyIH0gPSBnZXREYWlseU5vdGVTZXR0aW5ncygpO1xuICAgIGNvbnN0IFt0ZW1wbGF0ZUNvbnRlbnRzLCBJRm9sZEluZm9dID0gYXdhaXQgZ2V0VGVtcGxhdGVJbmZvKHRlbXBsYXRlKTtcbiAgICBjb25zdCBmaWxlbmFtZSA9IGRhdGUuZm9ybWF0KGZvcm1hdCk7XG4gICAgY29uc3Qgbm9ybWFsaXplZFBhdGggPSBhd2FpdCBnZXROb3RlUGF0aChmb2xkZXIsIGZpbGVuYW1lKTtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBjcmVhdGVkRmlsZSA9IGF3YWl0IHZhdWx0LmNyZWF0ZShub3JtYWxpemVkUGF0aCwgdGVtcGxhdGVDb250ZW50c1xuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKmRhdGVcXHMqfX0vZ2ksIGZpbGVuYW1lKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnRpbWVcXHMqfX0vZ2ksIG1vbWVudCgpLmZvcm1hdChcIkhIOm1tXCIpKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnRpdGxlXFxzKn19L2dpLCBmaWxlbmFtZSlcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyooZGF0ZXx0aW1lKVxccyooKFsrLV1cXGQrKShbeXFtd2Roc10pKT9cXHMqKDouKz8pP319L2dpLCAoXywgX3RpbWVPckRhdGUsIGNhbGMsIHRpbWVEZWx0YSwgdW5pdCwgbW9tZW50Rm9ybWF0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBub3cgPSBtb21lbnQoKTtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnREYXRlID0gZGF0ZS5jbG9uZSgpLnNldCh7XG4gICAgICAgICAgICAgICAgaG91cjogbm93LmdldChcImhvdXJcIiksXG4gICAgICAgICAgICAgICAgbWludXRlOiBub3cuZ2V0KFwibWludXRlXCIpLFxuICAgICAgICAgICAgICAgIHNlY29uZDogbm93LmdldChcInNlY29uZFwiKSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgaWYgKGNhbGMpIHtcbiAgICAgICAgICAgICAgICBjdXJyZW50RGF0ZS5hZGQocGFyc2VJbnQodGltZURlbHRhLCAxMCksIHVuaXQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKG1vbWVudEZvcm1hdCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBjdXJyZW50RGF0ZS5mb3JtYXQobW9tZW50Rm9ybWF0LnN1YnN0cmluZygxKS50cmltKCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGN1cnJlbnREYXRlLmZvcm1hdChmb3JtYXQpO1xuICAgICAgICB9KVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnllc3RlcmRheVxccyp9fS9naSwgZGF0ZS5jbG9uZSgpLnN1YnRyYWN0KDEsIFwiZGF5XCIpLmZvcm1hdChmb3JtYXQpKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnRvbW9ycm93XFxzKn19L2dpLCBkYXRlLmNsb25lKCkuYWRkKDEsIFwiZFwiKS5mb3JtYXQoZm9ybWF0KSkpO1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgICAgICBhcHAuZm9sZE1hbmFnZXIuc2F2ZShjcmVhdGVkRmlsZSwgSUZvbGRJbmZvKTtcbiAgICAgICAgcmV0dXJuIGNyZWF0ZWRGaWxlO1xuICAgIH1cbiAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoYEZhaWxlZCB0byBjcmVhdGUgZmlsZTogJyR7bm9ybWFsaXplZFBhdGh9J2AsIGVycik7XG4gICAgICAgIG5ldyBvYnNpZGlhbi5Ob3RpY2UoXCJVbmFibGUgdG8gY3JlYXRlIG5ldyBmaWxlLlwiKTtcbiAgICB9XG59XG5mdW5jdGlvbiBnZXREYWlseU5vdGUoZGF0ZSwgZGFpbHlOb3Rlcykge1xuICAgIHJldHVybiBkYWlseU5vdGVzW2dldERhdGVVSUQoZGF0ZSwgXCJkYXlcIildID8/IG51bGw7XG59XG5mdW5jdGlvbiBnZXRBbGxEYWlseU5vdGVzKCkge1xuICAgIC8qKlxuICAgICAqIEZpbmQgYWxsIGRhaWx5IG5vdGVzIGluIHRoZSBkYWlseSBub3RlIGZvbGRlclxuICAgICAqL1xuICAgIGNvbnN0IHsgdmF1bHQgfSA9IHdpbmRvdy5hcHA7XG4gICAgY29uc3QgeyBmb2xkZXIgfSA9IGdldERhaWx5Tm90ZVNldHRpbmdzKCk7XG4gICAgY29uc3QgZGFpbHlOb3Rlc0ZvbGRlciA9IHZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChvYnNpZGlhbi5ub3JtYWxpemVQYXRoKGZvbGRlcikpO1xuICAgIGlmICghZGFpbHlOb3Rlc0ZvbGRlcikge1xuICAgICAgICB0aHJvdyBuZXcgRGFpbHlOb3Rlc0ZvbGRlck1pc3NpbmdFcnJvcihcIkZhaWxlZCB0byBmaW5kIGRhaWx5IG5vdGVzIGZvbGRlclwiKTtcbiAgICB9XG4gICAgY29uc3QgZGFpbHlOb3RlcyA9IHt9O1xuICAgIG9ic2lkaWFuLlZhdWx0LnJlY3Vyc2VDaGlsZHJlbihkYWlseU5vdGVzRm9sZGVyLCAobm90ZSkgPT4ge1xuICAgICAgICBpZiAobm90ZSBpbnN0YW5jZW9mIG9ic2lkaWFuLlRGaWxlKSB7XG4gICAgICAgICAgICBjb25zdCBkYXRlID0gZ2V0RGF0ZUZyb21GaWxlKG5vdGUsIFwiZGF5XCIpO1xuICAgICAgICAgICAgaWYgKGRhdGUpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyaW5nID0gZ2V0RGF0ZVVJRChkYXRlLCBcImRheVwiKTtcbiAgICAgICAgICAgICAgICBkYWlseU5vdGVzW2RhdGVTdHJpbmddID0gbm90ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiBkYWlseU5vdGVzO1xufVxuXG5jbGFzcyBXZWVrbHlOb3Rlc0ZvbGRlck1pc3NpbmdFcnJvciBleHRlbmRzIEVycm9yIHtcbn1cbmZ1bmN0aW9uIGdldERheXNPZldlZWsoKSB7XG4gICAgY29uc3QgeyBtb21lbnQgfSA9IHdpbmRvdztcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGxldCB3ZWVrU3RhcnQgPSBtb21lbnQubG9jYWxlRGF0YSgpLl93ZWVrLmRvdztcbiAgICBjb25zdCBkYXlzT2ZXZWVrID0gW1xuICAgICAgICBcInN1bmRheVwiLFxuICAgICAgICBcIm1vbmRheVwiLFxuICAgICAgICBcInR1ZXNkYXlcIixcbiAgICAgICAgXCJ3ZWRuZXNkYXlcIixcbiAgICAgICAgXCJ0aHVyc2RheVwiLFxuICAgICAgICBcImZyaWRheVwiLFxuICAgICAgICBcInNhdHVyZGF5XCIsXG4gICAgXTtcbiAgICB3aGlsZSAod2Vla1N0YXJ0KSB7XG4gICAgICAgIGRheXNPZldlZWsucHVzaChkYXlzT2ZXZWVrLnNoaWZ0KCkpO1xuICAgICAgICB3ZWVrU3RhcnQtLTtcbiAgICB9XG4gICAgcmV0dXJuIGRheXNPZldlZWs7XG59XG5mdW5jdGlvbiBnZXREYXlPZldlZWtOdW1lcmljYWxWYWx1ZShkYXlPZldlZWtOYW1lKSB7XG4gICAgcmV0dXJuIGdldERheXNPZldlZWsoKS5pbmRleE9mKGRheU9mV2Vla05hbWUudG9Mb3dlckNhc2UoKSk7XG59XG5hc3luYyBmdW5jdGlvbiBjcmVhdGVXZWVrbHlOb3RlKGRhdGUpIHtcbiAgICBjb25zdCB7IHZhdWx0IH0gPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHsgdGVtcGxhdGUsIGZvcm1hdCwgZm9sZGVyIH0gPSBnZXRXZWVrbHlOb3RlU2V0dGluZ3MoKTtcbiAgICBjb25zdCBbdGVtcGxhdGVDb250ZW50cywgSUZvbGRJbmZvXSA9IGF3YWl0IGdldFRlbXBsYXRlSW5mbyh0ZW1wbGF0ZSk7XG4gICAgY29uc3QgZmlsZW5hbWUgPSBkYXRlLmZvcm1hdChmb3JtYXQpO1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRQYXRoID0gYXdhaXQgZ2V0Tm90ZVBhdGgoZm9sZGVyLCBmaWxlbmFtZSk7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY3JlYXRlZEZpbGUgPSBhd2FpdCB2YXVsdC5jcmVhdGUobm9ybWFsaXplZFBhdGgsIHRlbXBsYXRlQ29udGVudHNcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyooZGF0ZXx0aW1lKVxccyooKFsrLV1cXGQrKShbeXFtd2Roc10pKT9cXHMqKDouKz8pP319L2dpLCAoXywgX3RpbWVPckRhdGUsIGNhbGMsIHRpbWVEZWx0YSwgdW5pdCwgbW9tZW50Rm9ybWF0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBub3cgPSB3aW5kb3cubW9tZW50KCk7XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50RGF0ZSA9IGRhdGUuY2xvbmUoKS5zZXQoe1xuICAgICAgICAgICAgICAgIGhvdXI6IG5vdy5nZXQoXCJob3VyXCIpLFxuICAgICAgICAgICAgICAgIG1pbnV0ZTogbm93LmdldChcIm1pbnV0ZVwiKSxcbiAgICAgICAgICAgICAgICBzZWNvbmQ6IG5vdy5nZXQoXCJzZWNvbmRcIiksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmIChjYWxjKSB7XG4gICAgICAgICAgICAgICAgY3VycmVudERhdGUuYWRkKHBhcnNlSW50KHRpbWVEZWx0YSwgMTApLCB1bml0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChtb21lbnRGb3JtYXQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gY3VycmVudERhdGUuZm9ybWF0KG1vbWVudEZvcm1hdC5zdWJzdHJpbmcoMSkudHJpbSgpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBjdXJyZW50RGF0ZS5mb3JtYXQoZm9ybWF0KTtcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyp0aXRsZVxccyp9fS9naSwgZmlsZW5hbWUpXG4gICAgICAgICAgICAucmVwbGFjZSgve3tcXHMqdGltZVxccyp9fS9naSwgd2luZG93Lm1vbWVudCgpLmZvcm1hdChcIkhIOm1tXCIpKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKihzdW5kYXl8bW9uZGF5fHR1ZXNkYXl8d2VkbmVzZGF5fHRodXJzZGF5fGZyaWRheXxzYXR1cmRheSlcXHMqOiguKj8pfX0vZ2ksIChfLCBkYXlPZldlZWssIG1vbWVudEZvcm1hdCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgZGF5ID0gZ2V0RGF5T2ZXZWVrTnVtZXJpY2FsVmFsdWUoZGF5T2ZXZWVrKTtcbiAgICAgICAgICAgIHJldHVybiBkYXRlLndlZWtkYXkoZGF5KS5mb3JtYXQobW9tZW50Rm9ybWF0LnRyaW0oKSk7XG4gICAgICAgIH0pKTtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnlcbiAgICAgICAgd2luZG93LmFwcC5mb2xkTWFuYWdlci5zYXZlKGNyZWF0ZWRGaWxlLCBJRm9sZEluZm8pO1xuICAgICAgICByZXR1cm4gY3JlYXRlZEZpbGU7XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihgRmFpbGVkIHRvIGNyZWF0ZSBmaWxlOiAnJHtub3JtYWxpemVkUGF0aH0nYCwgZXJyKTtcbiAgICAgICAgbmV3IG9ic2lkaWFuLk5vdGljZShcIlVuYWJsZSB0byBjcmVhdGUgbmV3IGZpbGUuXCIpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIGdldFdlZWtseU5vdGUoZGF0ZSwgd2Vla2x5Tm90ZXMpIHtcbiAgICByZXR1cm4gd2Vla2x5Tm90ZXNbZ2V0RGF0ZVVJRChkYXRlLCBcIndlZWtcIildID8/IG51bGw7XG59XG5mdW5jdGlvbiBnZXRBbGxXZWVrbHlOb3RlcygpIHtcbiAgICBjb25zdCB3ZWVrbHlOb3RlcyA9IHt9O1xuICAgIGlmICghYXBwSGFzV2Vla2x5Tm90ZXNQbHVnaW5Mb2FkZWQoKSkge1xuICAgICAgICByZXR1cm4gd2Vla2x5Tm90ZXM7XG4gICAgfVxuICAgIGNvbnN0IHsgdmF1bHQgfSA9IHdpbmRvdy5hcHA7XG4gICAgY29uc3QgeyBmb2xkZXIgfSA9IGdldFdlZWtseU5vdGVTZXR0aW5ncygpO1xuICAgIGNvbnN0IHdlZWtseU5vdGVzRm9sZGVyID0gdmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKG9ic2lkaWFuLm5vcm1hbGl6ZVBhdGgoZm9sZGVyKSk7XG4gICAgaWYgKCF3ZWVrbHlOb3Rlc0ZvbGRlcikge1xuICAgICAgICB0aHJvdyBuZXcgV2Vla2x5Tm90ZXNGb2xkZXJNaXNzaW5nRXJyb3IoXCJGYWlsZWQgdG8gZmluZCB3ZWVrbHkgbm90ZXMgZm9sZGVyXCIpO1xuICAgIH1cbiAgICBvYnNpZGlhbi5WYXVsdC5yZWN1cnNlQ2hpbGRyZW4od2Vla2x5Tm90ZXNGb2xkZXIsIChub3RlKSA9PiB7XG4gICAgICAgIGlmIChub3RlIGluc3RhbmNlb2Ygb2JzaWRpYW4uVEZpbGUpIHtcbiAgICAgICAgICAgIGNvbnN0IGRhdGUgPSBnZXREYXRlRnJvbUZpbGUobm90ZSwgXCJ3ZWVrXCIpO1xuICAgICAgICAgICAgaWYgKGRhdGUpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyaW5nID0gZ2V0RGF0ZVVJRChkYXRlLCBcIndlZWtcIik7XG4gICAgICAgICAgICAgICAgd2Vla2x5Tm90ZXNbZGF0ZVN0cmluZ10gPSBub3RlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHdlZWtseU5vdGVzO1xufVxuXG5jbGFzcyBNb250aGx5Tm90ZXNGb2xkZXJNaXNzaW5nRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG59XG4vKipcbiAqIFRoaXMgZnVuY3Rpb24gbWltaWNzIHRoZSBiZWhhdmlvciBvZiB0aGUgZGFpbHktbm90ZXMgcGx1Z2luXG4gKiBzbyBpdCB3aWxsIHJlcGxhY2Uge3tkYXRlfX0sIHt7dGl0bGV9fSwgYW5kIHt7dGltZX19IHdpdGggdGhlXG4gKiBmb3JtYXR0ZWQgdGltZXN0YW1wLlxuICpcbiAqIE5vdGU6IGl0IGhhcyBhbiBhZGRlZCBib251cyB0aGF0IGl0J3Mgbm90ICd0b2RheScgc3BlY2lmaWMuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGNyZWF0ZU1vbnRobHlOb3RlKGRhdGUpIHtcbiAgICBjb25zdCB7IHZhdWx0IH0gPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHsgdGVtcGxhdGUsIGZvcm1hdCwgZm9sZGVyIH0gPSBnZXRNb250aGx5Tm90ZVNldHRpbmdzKCk7XG4gICAgY29uc3QgW3RlbXBsYXRlQ29udGVudHMsIElGb2xkSW5mb10gPSBhd2FpdCBnZXRUZW1wbGF0ZUluZm8odGVtcGxhdGUpO1xuICAgIGNvbnN0IGZpbGVuYW1lID0gZGF0ZS5mb3JtYXQoZm9ybWF0KTtcbiAgICBjb25zdCBub3JtYWxpemVkUGF0aCA9IGF3YWl0IGdldE5vdGVQYXRoKGZvbGRlciwgZmlsZW5hbWUpO1xuICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGNyZWF0ZWRGaWxlID0gYXdhaXQgdmF1bHQuY3JlYXRlKG5vcm1hbGl6ZWRQYXRoLCB0ZW1wbGF0ZUNvbnRlbnRzXG4gICAgICAgICAgICAucmVwbGFjZSgve3tcXHMqKGRhdGV8dGltZSlcXHMqKChbKy1dXFxkKykoW3lxbXdkaHNdKSk/XFxzKig6Lis/KT99fS9naSwgKF8sIF90aW1lT3JEYXRlLCBjYWxjLCB0aW1lRGVsdGEsIHVuaXQsIG1vbWVudEZvcm1hdCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgbm93ID0gd2luZG93Lm1vbWVudCgpO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudERhdGUgPSBkYXRlLmNsb25lKCkuc2V0KHtcbiAgICAgICAgICAgICAgICBob3VyOiBub3cuZ2V0KFwiaG91clwiKSxcbiAgICAgICAgICAgICAgICBtaW51dGU6IG5vdy5nZXQoXCJtaW51dGVcIiksXG4gICAgICAgICAgICAgICAgc2Vjb25kOiBub3cuZ2V0KFwic2Vjb25kXCIpLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBpZiAoY2FsYykge1xuICAgICAgICAgICAgICAgIGN1cnJlbnREYXRlLmFkZChwYXJzZUludCh0aW1lRGVsdGEsIDEwKSwgdW5pdCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAobW9tZW50Rm9ybWF0KSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGN1cnJlbnREYXRlLmZvcm1hdChtb21lbnRGb3JtYXQuc3Vic3RyaW5nKDEpLnRyaW0oKSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gY3VycmVudERhdGUuZm9ybWF0KGZvcm1hdCk7XG4gICAgICAgIH0pXG4gICAgICAgICAgICAucmVwbGFjZSgve3tcXHMqZGF0ZVxccyp9fS9naSwgZmlsZW5hbWUpXG4gICAgICAgICAgICAucmVwbGFjZSgve3tcXHMqdGltZVxccyp9fS9naSwgd2luZG93Lm1vbWVudCgpLmZvcm1hdChcIkhIOm1tXCIpKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnRpdGxlXFxzKn19L2dpLCBmaWxlbmFtZSkpO1xuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgICAgICB3aW5kb3cuYXBwLmZvbGRNYW5hZ2VyLnNhdmUoY3JlYXRlZEZpbGUsIElGb2xkSW5mbyk7XG4gICAgICAgIHJldHVybiBjcmVhdGVkRmlsZTtcbiAgICB9XG4gICAgY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBGYWlsZWQgdG8gY3JlYXRlIGZpbGU6ICcke25vcm1hbGl6ZWRQYXRofSdgLCBlcnIpO1xuICAgICAgICBuZXcgb2JzaWRpYW4uTm90aWNlKFwiVW5hYmxlIHRvIGNyZWF0ZSBuZXcgZmlsZS5cIik7XG4gICAgfVxufVxuZnVuY3Rpb24gZ2V0TW9udGhseU5vdGUoZGF0ZSwgbW9udGhseU5vdGVzKSB7XG4gICAgcmV0dXJuIG1vbnRobHlOb3Rlc1tnZXREYXRlVUlEKGRhdGUsIFwibW9udGhcIildID8/IG51bGw7XG59XG5mdW5jdGlvbiBnZXRBbGxNb250aGx5Tm90ZXMoKSB7XG4gICAgY29uc3QgbW9udGhseU5vdGVzID0ge307XG4gICAgaWYgKCFhcHBIYXNNb250aGx5Tm90ZXNQbHVnaW5Mb2FkZWQoKSkge1xuICAgICAgICByZXR1cm4gbW9udGhseU5vdGVzO1xuICAgIH1cbiAgICBjb25zdCB7IHZhdWx0IH0gPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHsgZm9sZGVyIH0gPSBnZXRNb250aGx5Tm90ZVNldHRpbmdzKCk7XG4gICAgY29uc3QgbW9udGhseU5vdGVzRm9sZGVyID0gdmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKG9ic2lkaWFuLm5vcm1hbGl6ZVBhdGgoZm9sZGVyKSk7XG4gICAgaWYgKCFtb250aGx5Tm90ZXNGb2xkZXIpIHtcbiAgICAgICAgdGhyb3cgbmV3IE1vbnRobHlOb3Rlc0ZvbGRlck1pc3NpbmdFcnJvcihcIkZhaWxlZCB0byBmaW5kIG1vbnRobHkgbm90ZXMgZm9sZGVyXCIpO1xuICAgIH1cbiAgICBvYnNpZGlhbi5WYXVsdC5yZWN1cnNlQ2hpbGRyZW4obW9udGhseU5vdGVzRm9sZGVyLCAobm90ZSkgPT4ge1xuICAgICAgICBpZiAobm90ZSBpbnN0YW5jZW9mIG9ic2lkaWFuLlRGaWxlKSB7XG4gICAgICAgICAgICBjb25zdCBkYXRlID0gZ2V0RGF0ZUZyb21GaWxlKG5vdGUsIFwibW9udGhcIik7XG4gICAgICAgICAgICBpZiAoZGF0ZSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGRhdGVTdHJpbmcgPSBnZXREYXRlVUlEKGRhdGUsIFwibW9udGhcIik7XG4gICAgICAgICAgICAgICAgbW9udGhseU5vdGVzW2RhdGVTdHJpbmddID0gbm90ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiBtb250aGx5Tm90ZXM7XG59XG5cbmNsYXNzIFF1YXJ0ZXJseU5vdGVzRm9sZGVyTWlzc2luZ0Vycm9yIGV4dGVuZHMgRXJyb3Ige1xufVxuLyoqXG4gKiBUaGlzIGZ1bmN0aW9uIG1pbWljcyB0aGUgYmVoYXZpb3Igb2YgdGhlIGRhaWx5LW5vdGVzIHBsdWdpblxuICogc28gaXQgd2lsbCByZXBsYWNlIHt7ZGF0ZX19LCB7e3RpdGxlfX0sIGFuZCB7e3RpbWV9fSB3aXRoIHRoZVxuICogZm9ybWF0dGVkIHRpbWVzdGFtcC5cbiAqXG4gKiBOb3RlOiBpdCBoYXMgYW4gYWRkZWQgYm9udXMgdGhhdCBpdCdzIG5vdCAndG9kYXknIHNwZWNpZmljLlxuICovXG5hc3luYyBmdW5jdGlvbiBjcmVhdGVRdWFydGVybHlOb3RlKGRhdGUpIHtcbiAgICBjb25zdCB7IHZhdWx0IH0gPSB3aW5kb3cuYXBwO1xuICAgIGNvbnN0IHsgdGVtcGxhdGUsIGZvcm1hdCwgZm9sZGVyIH0gPSBnZXRRdWFydGVybHlOb3RlU2V0dGluZ3MoKTtcbiAgICBjb25zdCBbdGVtcGxhdGVDb250ZW50cywgSUZvbGRJbmZvXSA9IGF3YWl0IGdldFRlbXBsYXRlSW5mbyh0ZW1wbGF0ZSk7XG4gICAgY29uc3QgZmlsZW5hbWUgPSBkYXRlLmZvcm1hdChmb3JtYXQpO1xuICAgIGNvbnN0IG5vcm1hbGl6ZWRQYXRoID0gYXdhaXQgZ2V0Tm90ZVBhdGgoZm9sZGVyLCBmaWxlbmFtZSk7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY3JlYXRlZEZpbGUgPSBhd2FpdCB2YXVsdC5jcmVhdGUobm9ybWFsaXplZFBhdGgsIHRlbXBsYXRlQ29udGVudHNcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyooZGF0ZXx0aW1lKVxccyooKFsrLV1cXGQrKShbeXFtd2Roc10pKT9cXHMqKDouKz8pP319L2dpLCAoXywgX3RpbWVPckRhdGUsIGNhbGMsIHRpbWVEZWx0YSwgdW5pdCwgbW9tZW50Rm9ybWF0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBub3cgPSB3aW5kb3cubW9tZW50KCk7XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50RGF0ZSA9IGRhdGUuY2xvbmUoKS5zZXQoe1xuICAgICAgICAgICAgICAgIGhvdXI6IG5vdy5nZXQoXCJob3VyXCIpLFxuICAgICAgICAgICAgICAgIG1pbnV0ZTogbm93LmdldChcIm1pbnV0ZVwiKSxcbiAgICAgICAgICAgICAgICBzZWNvbmQ6IG5vdy5nZXQoXCJzZWNvbmRcIiksXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmIChjYWxjKSB7XG4gICAgICAgICAgICAgICAgY3VycmVudERhdGUuYWRkKHBhcnNlSW50KHRpbWVEZWx0YSwgMTApLCB1bml0KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChtb21lbnRGb3JtYXQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gY3VycmVudERhdGUuZm9ybWF0KG1vbWVudEZvcm1hdC5zdWJzdHJpbmcoMSkudHJpbSgpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBjdXJyZW50RGF0ZS5mb3JtYXQoZm9ybWF0KTtcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccypkYXRlXFxzKn19L2dpLCBmaWxlbmFtZSlcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyp0aW1lXFxzKn19L2dpLCB3aW5kb3cubW9tZW50KCkuZm9ybWF0KFwiSEg6bW1cIikpXG4gICAgICAgICAgICAucmVwbGFjZSgve3tcXHMqdGl0bGVcXHMqfX0vZ2ksIGZpbGVuYW1lKSk7XG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG4gICAgICAgIHdpbmRvdy5hcHAuZm9sZE1hbmFnZXIuc2F2ZShjcmVhdGVkRmlsZSwgSUZvbGRJbmZvKTtcbiAgICAgICAgcmV0dXJuIGNyZWF0ZWRGaWxlO1xuICAgIH1cbiAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgIGNvbnNvbGUuZXJyb3IoYEZhaWxlZCB0byBjcmVhdGUgZmlsZTogJyR7bm9ybWFsaXplZFBhdGh9J2AsIGVycik7XG4gICAgICAgIG5ldyBvYnNpZGlhbi5Ob3RpY2UoXCJVbmFibGUgdG8gY3JlYXRlIG5ldyBmaWxlLlwiKTtcbiAgICB9XG59XG5mdW5jdGlvbiBnZXRRdWFydGVybHlOb3RlKGRhdGUsIHF1YXJ0ZXJseSkge1xuICAgIHJldHVybiBxdWFydGVybHlbZ2V0RGF0ZVVJRChkYXRlLCBcInF1YXJ0ZXJcIildID8/IG51bGw7XG59XG5mdW5jdGlvbiBnZXRBbGxRdWFydGVybHlOb3RlcygpIHtcbiAgICBjb25zdCBxdWFydGVybHkgPSB7fTtcbiAgICBpZiAoIWFwcEhhc1F1YXJ0ZXJseU5vdGVzUGx1Z2luTG9hZGVkKCkpIHtcbiAgICAgICAgcmV0dXJuIHF1YXJ0ZXJseTtcbiAgICB9XG4gICAgY29uc3QgeyB2YXVsdCB9ID0gd2luZG93LmFwcDtcbiAgICBjb25zdCB7IGZvbGRlciB9ID0gZ2V0UXVhcnRlcmx5Tm90ZVNldHRpbmdzKCk7XG4gICAgY29uc3QgcXVhcnRlcmx5Rm9sZGVyID0gdmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKG9ic2lkaWFuLm5vcm1hbGl6ZVBhdGgoZm9sZGVyKSk7XG4gICAgaWYgKCFxdWFydGVybHlGb2xkZXIpIHtcbiAgICAgICAgdGhyb3cgbmV3IFF1YXJ0ZXJseU5vdGVzRm9sZGVyTWlzc2luZ0Vycm9yKFwiRmFpbGVkIHRvIGZpbmQgcXVhcnRlcmx5IG5vdGVzIGZvbGRlclwiKTtcbiAgICB9XG4gICAgb2JzaWRpYW4uVmF1bHQucmVjdXJzZUNoaWxkcmVuKHF1YXJ0ZXJseUZvbGRlciwgKG5vdGUpID0+IHtcbiAgICAgICAgaWYgKG5vdGUgaW5zdGFuY2VvZiBvYnNpZGlhbi5URmlsZSkge1xuICAgICAgICAgICAgY29uc3QgZGF0ZSA9IGdldERhdGVGcm9tRmlsZShub3RlLCBcInF1YXJ0ZXJcIik7XG4gICAgICAgICAgICBpZiAoZGF0ZSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGRhdGVTdHJpbmcgPSBnZXREYXRlVUlEKGRhdGUsIFwicXVhcnRlclwiKTtcbiAgICAgICAgICAgICAgICBxdWFydGVybHlbZGF0ZVN0cmluZ10gPSBub3RlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHF1YXJ0ZXJseTtcbn1cblxuY2xhc3MgWWVhcmx5Tm90ZXNGb2xkZXJNaXNzaW5nRXJyb3IgZXh0ZW5kcyBFcnJvciB7XG59XG4vKipcbiAqIFRoaXMgZnVuY3Rpb24gbWltaWNzIHRoZSBiZWhhdmlvciBvZiB0aGUgZGFpbHktbm90ZXMgcGx1Z2luXG4gKiBzbyBpdCB3aWxsIHJlcGxhY2Uge3tkYXRlfX0sIHt7dGl0bGV9fSwgYW5kIHt7dGltZX19IHdpdGggdGhlXG4gKiBmb3JtYXR0ZWQgdGltZXN0YW1wLlxuICpcbiAqIE5vdGU6IGl0IGhhcyBhbiBhZGRlZCBib251cyB0aGF0IGl0J3Mgbm90ICd0b2RheScgc3BlY2lmaWMuXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGNyZWF0ZVllYXJseU5vdGUoZGF0ZSkge1xuICAgIGNvbnN0IHsgdmF1bHQgfSA9IHdpbmRvdy5hcHA7XG4gICAgY29uc3QgeyB0ZW1wbGF0ZSwgZm9ybWF0LCBmb2xkZXIgfSA9IGdldFllYXJseU5vdGVTZXR0aW5ncygpO1xuICAgIGNvbnN0IFt0ZW1wbGF0ZUNvbnRlbnRzLCBJRm9sZEluZm9dID0gYXdhaXQgZ2V0VGVtcGxhdGVJbmZvKHRlbXBsYXRlKTtcbiAgICBjb25zdCBmaWxlbmFtZSA9IGRhdGUuZm9ybWF0KGZvcm1hdCk7XG4gICAgY29uc3Qgbm9ybWFsaXplZFBhdGggPSBhd2FpdCBnZXROb3RlUGF0aChmb2xkZXIsIGZpbGVuYW1lKTtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBjcmVhdGVkRmlsZSA9IGF3YWl0IHZhdWx0LmNyZWF0ZShub3JtYWxpemVkUGF0aCwgdGVtcGxhdGVDb250ZW50c1xuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKihkYXRlfHRpbWUpXFxzKigoWystXVxcZCspKFt5cW13ZGhzXSkpP1xccyooOi4rPyk/fX0vZ2ksIChfLCBfdGltZU9yRGF0ZSwgY2FsYywgdGltZURlbHRhLCB1bml0LCBtb21lbnRGb3JtYXQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IG5vdyA9IHdpbmRvdy5tb21lbnQoKTtcbiAgICAgICAgICAgIGNvbnN0IGN1cnJlbnREYXRlID0gZGF0ZS5jbG9uZSgpLnNldCh7XG4gICAgICAgICAgICAgICAgaG91cjogbm93LmdldChcImhvdXJcIiksXG4gICAgICAgICAgICAgICAgbWludXRlOiBub3cuZ2V0KFwibWludXRlXCIpLFxuICAgICAgICAgICAgICAgIHNlY29uZDogbm93LmdldChcInNlY29uZFwiKSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgaWYgKGNhbGMpIHtcbiAgICAgICAgICAgICAgICBjdXJyZW50RGF0ZS5hZGQocGFyc2VJbnQodGltZURlbHRhLCAxMCksIHVuaXQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKG1vbWVudEZvcm1hdCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBjdXJyZW50RGF0ZS5mb3JtYXQobW9tZW50Rm9ybWF0LnN1YnN0cmluZygxKS50cmltKCkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGN1cnJlbnREYXRlLmZvcm1hdChmb3JtYXQpO1xuICAgICAgICB9KVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKmRhdGVcXHMqfX0vZ2ksIGZpbGVuYW1lKVxuICAgICAgICAgICAgLnJlcGxhY2UoL3t7XFxzKnRpbWVcXHMqfX0vZ2ksIHdpbmRvdy5tb21lbnQoKS5mb3JtYXQoXCJISDptbVwiKSlcbiAgICAgICAgICAgIC5yZXBsYWNlKC97e1xccyp0aXRsZVxccyp9fS9naSwgZmlsZW5hbWUpKTtcbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnlcbiAgICAgICAgd2luZG93LmFwcC5mb2xkTWFuYWdlci5zYXZlKGNyZWF0ZWRGaWxlLCBJRm9sZEluZm8pO1xuICAgICAgICByZXR1cm4gY3JlYXRlZEZpbGU7XG4gICAgfVxuICAgIGNhdGNoIChlcnIpIHtcbiAgICAgICAgY29uc29sZS5lcnJvcihgRmFpbGVkIHRvIGNyZWF0ZSBmaWxlOiAnJHtub3JtYWxpemVkUGF0aH0nYCwgZXJyKTtcbiAgICAgICAgbmV3IG9ic2lkaWFuLk5vdGljZShcIlVuYWJsZSB0byBjcmVhdGUgbmV3IGZpbGUuXCIpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIGdldFllYXJseU5vdGUoZGF0ZSwgeWVhcmx5Tm90ZXMpIHtcbiAgICByZXR1cm4geWVhcmx5Tm90ZXNbZ2V0RGF0ZVVJRChkYXRlLCBcInllYXJcIildID8/IG51bGw7XG59XG5mdW5jdGlvbiBnZXRBbGxZZWFybHlOb3RlcygpIHtcbiAgICBjb25zdCB5ZWFybHlOb3RlcyA9IHt9O1xuICAgIGlmICghYXBwSGFzWWVhcmx5Tm90ZXNQbHVnaW5Mb2FkZWQoKSkge1xuICAgICAgICByZXR1cm4geWVhcmx5Tm90ZXM7XG4gICAgfVxuICAgIGNvbnN0IHsgdmF1bHQgfSA9IHdpbmRvdy5hcHA7XG4gICAgY29uc3QgeyBmb2xkZXIgfSA9IGdldFllYXJseU5vdGVTZXR0aW5ncygpO1xuICAgIGNvbnN0IHllYXJseU5vdGVzRm9sZGVyID0gdmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKG9ic2lkaWFuLm5vcm1hbGl6ZVBhdGgoZm9sZGVyKSk7XG4gICAgaWYgKCF5ZWFybHlOb3Rlc0ZvbGRlcikge1xuICAgICAgICB0aHJvdyBuZXcgWWVhcmx5Tm90ZXNGb2xkZXJNaXNzaW5nRXJyb3IoXCJGYWlsZWQgdG8gZmluZCB5ZWFybHkgbm90ZXMgZm9sZGVyXCIpO1xuICAgIH1cbiAgICBvYnNpZGlhbi5WYXVsdC5yZWN1cnNlQ2hpbGRyZW4oeWVhcmx5Tm90ZXNGb2xkZXIsIChub3RlKSA9PiB7XG4gICAgICAgIGlmIChub3RlIGluc3RhbmNlb2Ygb2JzaWRpYW4uVEZpbGUpIHtcbiAgICAgICAgICAgIGNvbnN0IGRhdGUgPSBnZXREYXRlRnJvbUZpbGUobm90ZSwgXCJ5ZWFyXCIpO1xuICAgICAgICAgICAgaWYgKGRhdGUpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyaW5nID0gZ2V0RGF0ZVVJRChkYXRlLCBcInllYXJcIik7XG4gICAgICAgICAgICAgICAgeWVhcmx5Tm90ZXNbZGF0ZVN0cmluZ10gPSBub3RlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSk7XG4gICAgcmV0dXJuIHllYXJseU5vdGVzO1xufVxuXG5mdW5jdGlvbiBhcHBIYXNEYWlseU5vdGVzUGx1Z2luTG9hZGVkKCkge1xuICAgIGNvbnN0IHsgYXBwIH0gPSB3aW5kb3c7XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1leHBsaWNpdC1hbnlcbiAgICBjb25zdCBkYWlseU5vdGVzUGx1Z2luID0gYXBwLmludGVybmFsUGx1Z2lucy5wbHVnaW5zW1wiZGFpbHktbm90ZXNcIl07XG4gICAgaWYgKGRhaWx5Tm90ZXNQbHVnaW4gJiYgZGFpbHlOb3Rlc1BsdWdpbi5lbmFibGVkKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBlcmlvZGljTm90ZXMgPSBhcHAucGx1Z2lucy5nZXRQbHVnaW4oXCJwZXJpb2RpYy1ub3Rlc1wiKTtcbiAgICByZXR1cm4gcGVyaW9kaWNOb3RlcyAmJiBwZXJpb2RpY05vdGVzLnNldHRpbmdzPy5kYWlseT8uZW5hYmxlZDtcbn1cbi8qKlxuICogWFhYOiBcIldlZWtseSBOb3Rlc1wiIGxpdmUgaW4gZWl0aGVyIHRoZSBDYWxlbmRhciBwbHVnaW4gb3IgdGhlIHBlcmlvZGljLW5vdGVzIHBsdWdpbi5cbiAqIENoZWNrIGJvdGggdW50aWwgdGhlIHdlZWtseSBub3RlcyBmZWF0dXJlIGlzIHJlbW92ZWQgZnJvbSB0aGUgQ2FsZW5kYXIgcGx1Z2luLlxuICovXG5mdW5jdGlvbiBhcHBIYXNXZWVrbHlOb3Rlc1BsdWdpbkxvYWRlZCgpIHtcbiAgICBjb25zdCB7IGFwcCB9ID0gd2luZG93O1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG4gICAgaWYgKGFwcC5wbHVnaW5zLmdldFBsdWdpbihcImNhbGVuZGFyXCIpKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBlcmlvZGljTm90ZXMgPSBhcHAucGx1Z2lucy5nZXRQbHVnaW4oXCJwZXJpb2RpYy1ub3Rlc1wiKTtcbiAgICByZXR1cm4gcGVyaW9kaWNOb3RlcyAmJiBwZXJpb2RpY05vdGVzLnNldHRpbmdzPy53ZWVrbHk/LmVuYWJsZWQ7XG59XG5mdW5jdGlvbiBhcHBIYXNNb250aGx5Tm90ZXNQbHVnaW5Mb2FkZWQoKSB7XG4gICAgY29uc3QgeyBhcHAgfSA9IHdpbmRvdztcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBlcmlvZGljTm90ZXMgPSBhcHAucGx1Z2lucy5nZXRQbHVnaW4oXCJwZXJpb2RpYy1ub3Rlc1wiKTtcbiAgICByZXR1cm4gcGVyaW9kaWNOb3RlcyAmJiBwZXJpb2RpY05vdGVzLnNldHRpbmdzPy5tb250aGx5Py5lbmFibGVkO1xufVxuZnVuY3Rpb24gYXBwSGFzUXVhcnRlcmx5Tm90ZXNQbHVnaW5Mb2FkZWQoKSB7XG4gICAgY29uc3QgeyBhcHAgfSA9IHdpbmRvdztcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLWV4cGxpY2l0LWFueVxuICAgIGNvbnN0IHBlcmlvZGljTm90ZXMgPSBhcHAucGx1Z2lucy5nZXRQbHVnaW4oXCJwZXJpb2RpYy1ub3Rlc1wiKTtcbiAgICByZXR1cm4gcGVyaW9kaWNOb3RlcyAmJiBwZXJpb2RpY05vdGVzLnNldHRpbmdzPy5xdWFydGVybHk/LmVuYWJsZWQ7XG59XG5mdW5jdGlvbiBhcHBIYXNZZWFybHlOb3Rlc1BsdWdpbkxvYWRlZCgpIHtcbiAgICBjb25zdCB7IGFwcCB9ID0gd2luZG93O1xuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBAdHlwZXNjcmlwdC1lc2xpbnQvbm8tZXhwbGljaXQtYW55XG4gICAgY29uc3QgcGVyaW9kaWNOb3RlcyA9IGFwcC5wbHVnaW5zLmdldFBsdWdpbihcInBlcmlvZGljLW5vdGVzXCIpO1xuICAgIHJldHVybiBwZXJpb2RpY05vdGVzICYmIHBlcmlvZGljTm90ZXMuc2V0dGluZ3M/LnllYXJseT8uZW5hYmxlZDtcbn1cbmZ1bmN0aW9uIGdldFBlcmlvZGljTm90ZVNldHRpbmdzKGdyYW51bGFyaXR5KSB7XG4gICAgY29uc3QgZ2V0U2V0dGluZ3MgPSB7XG4gICAgICAgIGRheTogZ2V0RGFpbHlOb3RlU2V0dGluZ3MsXG4gICAgICAgIHdlZWs6IGdldFdlZWtseU5vdGVTZXR0aW5ncyxcbiAgICAgICAgbW9udGg6IGdldE1vbnRobHlOb3RlU2V0dGluZ3MsXG4gICAgICAgIHF1YXJ0ZXI6IGdldFF1YXJ0ZXJseU5vdGVTZXR0aW5ncyxcbiAgICAgICAgeWVhcjogZ2V0WWVhcmx5Tm90ZVNldHRpbmdzLFxuICAgIH1bZ3JhbnVsYXJpdHldO1xuICAgIHJldHVybiBnZXRTZXR0aW5ncygpO1xufVxuZnVuY3Rpb24gY3JlYXRlUGVyaW9kaWNOb3RlKGdyYW51bGFyaXR5LCBkYXRlKSB7XG4gICAgY29uc3QgY3JlYXRlRm4gPSB7XG4gICAgICAgIGRheTogY3JlYXRlRGFpbHlOb3RlLFxuICAgICAgICBtb250aDogY3JlYXRlTW9udGhseU5vdGUsXG4gICAgICAgIHdlZWs6IGNyZWF0ZVdlZWtseU5vdGUsXG4gICAgfTtcbiAgICByZXR1cm4gY3JlYXRlRm5bZ3JhbnVsYXJpdHldKGRhdGUpO1xufVxuXG5leHBvcnRzLkRFRkFVTFRfREFJTFlfTk9URV9GT1JNQVQgPSBERUZBVUxUX0RBSUxZX05PVEVfRk9STUFUO1xuZXhwb3J0cy5ERUZBVUxUX01PTlRITFlfTk9URV9GT1JNQVQgPSBERUZBVUxUX01PTlRITFlfTk9URV9GT1JNQVQ7XG5leHBvcnRzLkRFRkFVTFRfUVVBUlRFUkxZX05PVEVfRk9STUFUID0gREVGQVVMVF9RVUFSVEVSTFlfTk9URV9GT1JNQVQ7XG5leHBvcnRzLkRFRkFVTFRfV0VFS0xZX05PVEVfRk9STUFUID0gREVGQVVMVF9XRUVLTFlfTk9URV9GT1JNQVQ7XG5leHBvcnRzLkRFRkFVTFRfWUVBUkxZX05PVEVfRk9STUFUID0gREVGQVVMVF9ZRUFSTFlfTk9URV9GT1JNQVQ7XG5leHBvcnRzLmFwcEhhc0RhaWx5Tm90ZXNQbHVnaW5Mb2FkZWQgPSBhcHBIYXNEYWlseU5vdGVzUGx1Z2luTG9hZGVkO1xuZXhwb3J0cy5hcHBIYXNNb250aGx5Tm90ZXNQbHVnaW5Mb2FkZWQgPSBhcHBIYXNNb250aGx5Tm90ZXNQbHVnaW5Mb2FkZWQ7XG5leHBvcnRzLmFwcEhhc1F1YXJ0ZXJseU5vdGVzUGx1Z2luTG9hZGVkID0gYXBwSGFzUXVhcnRlcmx5Tm90ZXNQbHVnaW5Mb2FkZWQ7XG5leHBvcnRzLmFwcEhhc1dlZWtseU5vdGVzUGx1Z2luTG9hZGVkID0gYXBwSGFzV2Vla2x5Tm90ZXNQbHVnaW5Mb2FkZWQ7XG5leHBvcnRzLmFwcEhhc1llYXJseU5vdGVzUGx1Z2luTG9hZGVkID0gYXBwSGFzWWVhcmx5Tm90ZXNQbHVnaW5Mb2FkZWQ7XG5leHBvcnRzLmNyZWF0ZURhaWx5Tm90ZSA9IGNyZWF0ZURhaWx5Tm90ZTtcbmV4cG9ydHMuY3JlYXRlTW9udGhseU5vdGUgPSBjcmVhdGVNb250aGx5Tm90ZTtcbmV4cG9ydHMuY3JlYXRlUGVyaW9kaWNOb3RlID0gY3JlYXRlUGVyaW9kaWNOb3RlO1xuZXhwb3J0cy5jcmVhdGVRdWFydGVybHlOb3RlID0gY3JlYXRlUXVhcnRlcmx5Tm90ZTtcbmV4cG9ydHMuY3JlYXRlV2Vla2x5Tm90ZSA9IGNyZWF0ZVdlZWtseU5vdGU7XG5leHBvcnRzLmNyZWF0ZVllYXJseU5vdGUgPSBjcmVhdGVZZWFybHlOb3RlO1xuZXhwb3J0cy5nZXRBbGxEYWlseU5vdGVzID0gZ2V0QWxsRGFpbHlOb3RlcztcbmV4cG9ydHMuZ2V0QWxsTW9udGhseU5vdGVzID0gZ2V0QWxsTW9udGhseU5vdGVzO1xuZXhwb3J0cy5nZXRBbGxRdWFydGVybHlOb3RlcyA9IGdldEFsbFF1YXJ0ZXJseU5vdGVzO1xuZXhwb3J0cy5nZXRBbGxXZWVrbHlOb3RlcyA9IGdldEFsbFdlZWtseU5vdGVzO1xuZXhwb3J0cy5nZXRBbGxZZWFybHlOb3RlcyA9IGdldEFsbFllYXJseU5vdGVzO1xuZXhwb3J0cy5nZXREYWlseU5vdGUgPSBnZXREYWlseU5vdGU7XG5leHBvcnRzLmdldERhaWx5Tm90ZVNldHRpbmdzID0gZ2V0RGFpbHlOb3RlU2V0dGluZ3M7XG5leHBvcnRzLmdldERhdGVGcm9tRmlsZSA9IGdldERhdGVGcm9tRmlsZTtcbmV4cG9ydHMuZ2V0RGF0ZUZyb21QYXRoID0gZ2V0RGF0ZUZyb21QYXRoO1xuZXhwb3J0cy5nZXREYXRlVUlEID0gZ2V0RGF0ZVVJRDtcbmV4cG9ydHMuZ2V0TW9udGhseU5vdGUgPSBnZXRNb250aGx5Tm90ZTtcbmV4cG9ydHMuZ2V0TW9udGhseU5vdGVTZXR0aW5ncyA9IGdldE1vbnRobHlOb3RlU2V0dGluZ3M7XG5leHBvcnRzLmdldFBlcmlvZGljTm90ZVNldHRpbmdzID0gZ2V0UGVyaW9kaWNOb3RlU2V0dGluZ3M7XG5leHBvcnRzLmdldFF1YXJ0ZXJseU5vdGUgPSBnZXRRdWFydGVybHlOb3RlO1xuZXhwb3J0cy5nZXRRdWFydGVybHlOb3RlU2V0dGluZ3MgPSBnZXRRdWFydGVybHlOb3RlU2V0dGluZ3M7XG5leHBvcnRzLmdldFRlbXBsYXRlSW5mbyA9IGdldFRlbXBsYXRlSW5mbztcbmV4cG9ydHMuZ2V0V2Vla2x5Tm90ZSA9IGdldFdlZWtseU5vdGU7XG5leHBvcnRzLmdldFdlZWtseU5vdGVTZXR0aW5ncyA9IGdldFdlZWtseU5vdGVTZXR0aW5ncztcbmV4cG9ydHMuZ2V0WWVhcmx5Tm90ZSA9IGdldFllYXJseU5vdGU7XG5leHBvcnRzLmdldFllYXJseU5vdGVTZXR0aW5ncyA9IGdldFllYXJseU5vdGVTZXR0aW5ncztcbiIsICJpbXBvcnQgeyBUaW1lclZpZXcsIFZJRVdfVFlQRV9USU1FUiB9IGZyb20gJ1RpbWVyVmlldydcbmltcG9ydCB7IE5vdGljZSwgUGx1Z2luLCBXb3Jrc3BhY2VMZWFmIH0gZnJvbSAnb2JzaWRpYW4nXG5pbXBvcnQgUG9tb2Rvcm9TZXR0aW5ncywgeyB0eXBlIFNldHRpbmdzIH0gZnJvbSAnU2V0dGluZ3MnXG5pbXBvcnQgU3RhdHVzQmFyIGZyb20gJ1N0YXR1c0JhckNvbXBvbmVudC5zdmVsdGUnXG5pbXBvcnQgVGltZXIgZnJvbSAnVGltZXInXG5pbXBvcnQgVGFza3MgZnJvbSAnVGFza3MnXG5pbXBvcnQgVGFza1RyYWNrZXIgZnJvbSAnVGFza1RyYWNrZXInXG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBvbW9kb3JvVGltZXJQbHVnaW4gZXh0ZW5kcyBQbHVnaW4ge1xuICAgIHByaXZhdGUgc2V0dGluZ1RhYj86IFBvbW9kb3JvU2V0dGluZ3NcblxuICAgIHB1YmxpYyB0aW1lcj86IFRpbWVyXG5cbiAgICBwdWJsaWMgdGFza3M/OiBUYXNrc1xuXG4gICAgcHVibGljIHRyYWNrZXI/OiBUYXNrVHJhY2tlclxuXG4gICAgYXN5bmMgb25sb2FkKCkge1xuICAgICAgICBjb25zdCBzZXR0aW5ncyA9IGF3YWl0IHRoaXMubG9hZERhdGEoKVxuICAgICAgICB0aGlzLnNldHRpbmdUYWIgPSBuZXcgUG9tb2Rvcm9TZXR0aW5ncyh0aGlzLCBzZXR0aW5ncylcbiAgICAgICAgdGhpcy5hZGRTZXR0aW5nVGFiKHRoaXMuc2V0dGluZ1RhYilcbiAgICAgICAgdGhpcy50cmFja2VyID0gbmV3IFRhc2tUcmFja2VyKHRoaXMpXG4gICAgICAgIHRoaXMudGltZXIgPSBuZXcgVGltZXIodGhpcylcbiAgICAgICAgdGhpcy50YXNrcyA9IG5ldyBUYXNrcyh0aGlzKVxuXG4gICAgICAgIHRoaXMucmVnaXN0ZXJWaWV3KFZJRVdfVFlQRV9USU1FUiwgKGxlYWYpID0+IG5ldyBUaW1lclZpZXcodGhpcywgbGVhZikpXG5cbiAgICAgICAgLy8gcmliYm9uXG4gICAgICAgIHRoaXMuYWRkUmliYm9uSWNvbigndGltZXInLCAnVG9nZ2xlIHRpbWVyIHBhbmVsJywgKCkgPT4ge1xuICAgICAgICAgICAgbGV0IHsgd29ya3NwYWNlIH0gPSB0aGlzLmFwcFxuICAgICAgICAgICAgbGV0IGxlYXZlcyA9IHdvcmtzcGFjZS5nZXRMZWF2ZXNPZlR5cGUoVklFV19UWVBFX1RJTUVSKVxuICAgICAgICAgICAgaWYgKGxlYXZlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgd29ya3NwYWNlLmRldGFjaExlYXZlc09mVHlwZShWSUVXX1RZUEVfVElNRVIpXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuYWN0aXZhdGVWaWV3KClcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSlcblxuICAgICAgICAvLyBzdGF0dXMgYmFyXG4gICAgICAgIGNvbnN0IHN0YXR1cyA9IHRoaXMuYWRkU3RhdHVzQmFySXRlbSgpXG4gICAgICAgIHN0YXR1cy5jbGFzc05hbWUgPSBgJHtzdGF0dXMuY2xhc3NOYW1lfSBtb2QtY2xpY2thYmxlYFxuICAgICAgICBuZXcgU3RhdHVzQmFyKHsgdGFyZ2V0OiBzdGF0dXMsIHByb3BzOiB7IHN0b3JlOiB0aGlzLnRpbWVyIH0gfSlcblxuICAgICAgICAvLyBjb21tYW5kc1xuICAgICAgICB0aGlzLmFkZENvbW1hbmQoe1xuICAgICAgICAgICAgaWQ6ICd0b2dnbGUtdGltZXInLFxuICAgICAgICAgICAgbmFtZTogJ1RvZ2dsZSB0aW1lcicsXG4gICAgICAgICAgICBjYWxsYmFjazogKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMudGltZXI/LnRvZ2dsZVRpbWVyKClcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pXG5cbiAgICAgICAgdGhpcy5hZGRDb21tYW5kKHtcbiAgICAgICAgICAgIGlkOiAndG9nZ2xlLXRpbWVyLXBhbmVsJyxcbiAgICAgICAgICAgIG5hbWU6ICdUb2dnbGUgdGltZXIgcGFuZWwnLFxuICAgICAgICAgICAgY2FsbGJhY2s6ICgpID0+IHtcbiAgICAgICAgICAgICAgICBsZXQgeyB3b3Jrc3BhY2UgfSA9IHRoaXMuYXBwXG4gICAgICAgICAgICAgICAgbGV0IGxlYXZlcyA9IHdvcmtzcGFjZS5nZXRMZWF2ZXNPZlR5cGUoVklFV19UWVBFX1RJTUVSKVxuICAgICAgICAgICAgICAgIGlmIChsZWF2ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICB3b3Jrc3BhY2UuZGV0YWNoTGVhdmVzT2ZUeXBlKFZJRVdfVFlQRV9USU1FUilcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0aGlzLmFjdGl2YXRlVmlldygpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSlcblxuICAgICAgICB0aGlzLmFkZENvbW1hbmQoe1xuICAgICAgICAgICAgaWQ6ICdyZXNldC10aW1lcicsXG4gICAgICAgICAgICBuYW1lOiAnUmVzZXQgdGltZXInLFxuICAgICAgICAgICAgY2FsbGJhY2s6ICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnRpbWVyPy5yZXNldCgpXG4gICAgICAgICAgICAgICAgbmV3IE5vdGljZSgnVGltZXIgcmVzZXQnKVxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSlcblxuICAgICAgICB0aGlzLmFkZENvbW1hbmQoe1xuICAgICAgICAgICAgaWQ6ICd0b2dnbGUtbW9kZScsXG4gICAgICAgICAgICBuYW1lOiAnVG9nZ2xlIHRpbWVyIG1vZGUnLFxuICAgICAgICAgICAgY2FsbGJhY2s6ICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnRpbWVyPy50b2dnbGVNb2RlKCh0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIG5ldyBOb3RpY2UoYFRpbWVyIG1vZGU6ICR7dC5tb2RlfWApXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIGdldFNldHRpbmdzKCk6IFNldHRpbmdzIHtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAgIHRoaXMuc2V0dGluZ1RhYj8uZ2V0U2V0dGluZ3MoKSB8fCBQb21vZG9yb1NldHRpbmdzLkRFRkFVTFRfU0VUVElOR1NcbiAgICAgICAgKVxuICAgIH1cblxuICAgIG9udW5sb2FkKCkge1xuICAgICAgICB0aGlzLnNldHRpbmdUYWI/LnVubG9hZCgpXG4gICAgICAgIHRoaXMudGltZXI/LmRlc3Ryb3koKVxuICAgICAgICB0aGlzLnRhc2tzPy5kZXN0cm95KClcbiAgICAgICAgdGhpcy50cmFja2VyPy5kZXN0b3J5KClcbiAgICB9XG4gICAgYXN5bmMgYWN0aXZhdGVWaWV3KCkge1xuICAgICAgICBsZXQgeyB3b3Jrc3BhY2UgfSA9IHRoaXMuYXBwXG5cbiAgICAgICAgbGV0IGxlYWY6IFdvcmtzcGFjZUxlYWYgfCBudWxsID0gbnVsbFxuICAgICAgICBsZXQgbGVhdmVzID0gd29ya3NwYWNlLmdldExlYXZlc09mVHlwZShWSUVXX1RZUEVfVElNRVIpXG5cbiAgICAgICAgaWYgKGxlYXZlcy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICBsZWFmID0gbGVhdmVzWzBdXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsZWFmID0gd29ya3NwYWNlLmdldFJpZ2h0TGVhZihmYWxzZSlcbiAgICAgICAgICAgIGF3YWl0IGxlYWYuc2V0Vmlld1N0YXRlKHtcbiAgICAgICAgICAgICAgICB0eXBlOiBWSUVXX1RZUEVfVElNRVIsXG4gICAgICAgICAgICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuXG4gICAgICAgIHdvcmtzcGFjZS5yZXZlYWxMZWFmKGxlYWYpXG4gICAgfVxufVxuIiwgImltcG9ydCB7IEl0ZW1WaWV3LCBXb3Jrc3BhY2VMZWFmIH0gZnJvbSAnb2JzaWRpYW4nXG5pbXBvcnQgVGltZXJDb21wb25lbnQgZnJvbSAnLi9UaW1lclZpZXdDb21wb25lbnQuc3ZlbHRlJ1xuaW1wb3J0IFBvbW9kb3JvVGltZXJQbHVnaW4gZnJvbSAnbWFpbidcbmltcG9ydCB7IE1hcmtkb3duUmVuZGVyZXIgfSBmcm9tICdvYnNpZGlhbidcblxuZXhwb3J0IGNvbnN0IFZJRVdfVFlQRV9USU1FUiA9ICd0aW1lci12aWV3J1xuXG5leHBvcnQgY2xhc3MgVGltZXJWaWV3IGV4dGVuZHMgSXRlbVZpZXcge1xuICAgIHByaXZhdGUgY29tcG9uZW50PzogVGltZXJDb21wb25lbnRcbiAgICBwcml2YXRlIHBsdWdpblxuXG4gICAgY29uc3RydWN0b3IocGx1Z2luOiBQb21vZG9yb1RpbWVyUGx1Z2luLCBsZWFmOiBXb3Jrc3BhY2VMZWFmKSB7XG4gICAgICAgIHN1cGVyKGxlYWYpXG4gICAgICAgIHRoaXMucGx1Z2luID0gcGx1Z2luXG4gICAgICAgIHRoaXMuaWNvbiA9ICd0aW1lcidcbiAgICB9XG5cbiAgICBnZXRWaWV3VHlwZSgpOiBzdHJpbmcge1xuICAgICAgICByZXR1cm4gVklFV19UWVBFX1RJTUVSXG4gICAgfVxuXG4gICAgZ2V0RGlzcGxheVRleHQoKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuICdUaW1lcidcbiAgICB9XG5cbiAgICBhc3luYyBvbk9wZW4oKSB7XG4gICAgICAgIHRoaXMuY29tcG9uZW50ID0gbmV3IFRpbWVyQ29tcG9uZW50KHtcbiAgICAgICAgICAgIHRhcmdldDogdGhpcy5jb250ZW50RWwsXG4gICAgICAgICAgICBwcm9wczoge1xuICAgICAgICAgICAgICAgIHRpbWVyOiB0aGlzLnBsdWdpbi50aW1lcixcbiAgICAgICAgICAgICAgICB0YXNrczogdGhpcy5wbHVnaW4udGFza3MsXG4gICAgICAgICAgICAgICAgdHJhY2tlcjogdGhpcy5wbHVnaW4udHJhY2tlcixcbiAgICAgICAgICAgICAgICByZW5kZXI6IChjb250ZW50OiBzdHJpbmcsIGVsOiBIVE1MRWxlbWVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBNYXJrZG93blJlbmRlcmVyLnJlbmRlcihcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLmFwcCxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRlbnQsXG4gICAgICAgICAgICAgICAgICAgICAgICBlbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICcnLFxuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcyxcbiAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0sXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgYXN5bmMgb25DbG9zZSgpIHtcbiAgICAgICAgdGhpcy5jb21wb25lbnQ/LiRkZXN0cm95KClcbiAgICB9XG59XG4iLCAiLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIG5vb3AoKSB7fVxuXG5leHBvcnQgY29uc3QgaWRlbnRpdHkgPSAoeCkgPT4geDtcblxuLyoqXG4gKiBAdGVtcGxhdGUgVFxuICogQHRlbXBsYXRlIFNcbiAqIEBwYXJhbSB7VH0gdGFyXG4gKiBAcGFyYW0ge1N9IHNyY1xuICogQHJldHVybnMge1QgJiBTfVxuICovXG5leHBvcnQgZnVuY3Rpb24gYXNzaWduKHRhciwgc3JjKSB7XG5cdC8vIEB0cy1pZ25vcmVcblx0Zm9yIChjb25zdCBrIGluIHNyYykgdGFyW2tdID0gc3JjW2tdO1xuXHRyZXR1cm4gLyoqIEB0eXBlIHtUICYgU30gKi8gKHRhcik7XG59XG5cbi8vIEFkYXB0ZWQgZnJvbSBodHRwczovL2dpdGh1Yi5jb20vdGhlbi9pcy1wcm9taXNlL2Jsb2IvbWFzdGVyL2luZGV4LmpzXG4vLyBEaXN0cmlidXRlZCB1bmRlciBNSVQgTGljZW5zZSBodHRwczovL2dpdGh1Yi5jb20vdGhlbi9pcy1wcm9taXNlL2Jsb2IvbWFzdGVyL0xJQ0VOU0Vcbi8qKlxuICogQHBhcmFtIHthbnl9IHZhbHVlXG4gKiBAcmV0dXJucyB7dmFsdWUgaXMgUHJvbWlzZUxpa2U8YW55Pn1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzX3Byb21pc2UodmFsdWUpIHtcblx0cmV0dXJuIChcblx0XHQhIXZhbHVlICYmXG5cdFx0KHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIHZhbHVlID09PSAnZnVuY3Rpb24nKSAmJlxuXHRcdHR5cGVvZiAoLyoqIEB0eXBlIHthbnl9ICovICh2YWx1ZSkudGhlbikgPT09ICdmdW5jdGlvbidcblx0KTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZF9sb2NhdGlvbihlbGVtZW50LCBmaWxlLCBsaW5lLCBjb2x1bW4sIGNoYXIpIHtcblx0ZWxlbWVudC5fX3N2ZWx0ZV9tZXRhID0ge1xuXHRcdGxvYzogeyBmaWxlLCBsaW5lLCBjb2x1bW4sIGNoYXIgfVxuXHR9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcnVuKGZuKSB7XG5cdHJldHVybiBmbigpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmxhbmtfb2JqZWN0KCkge1xuXHRyZXR1cm4gT2JqZWN0LmNyZWF0ZShudWxsKTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0Z1bmN0aW9uW119IGZuc1xuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBydW5fYWxsKGZucykge1xuXHRmbnMuZm9yRWFjaChydW4pO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7YW55fSB0aGluZ1xuICogQHJldHVybnMge3RoaW5nIGlzIEZ1bmN0aW9ufVxuICovXG5leHBvcnQgZnVuY3Rpb24gaXNfZnVuY3Rpb24odGhpbmcpIHtcblx0cmV0dXJuIHR5cGVvZiB0aGluZyA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuLyoqIEByZXR1cm5zIHtib29sZWFufSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNhZmVfbm90X2VxdWFsKGEsIGIpIHtcblx0cmV0dXJuIGEgIT0gYSA/IGIgPT0gYiA6IGEgIT09IGIgfHwgKGEgJiYgdHlwZW9mIGEgPT09ICdvYmplY3QnKSB8fCB0eXBlb2YgYSA9PT0gJ2Z1bmN0aW9uJztcbn1cblxubGV0IHNyY191cmxfZXF1YWxfYW5jaG9yO1xuXG4vKipcbiAqIEBwYXJhbSB7c3RyaW5nfSBlbGVtZW50X3NyY1xuICogQHBhcmFtIHtzdHJpbmd9IHVybFxuICogQHJldHVybnMge2Jvb2xlYW59XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzcmNfdXJsX2VxdWFsKGVsZW1lbnRfc3JjLCB1cmwpIHtcblx0aWYgKGVsZW1lbnRfc3JjID09PSB1cmwpIHJldHVybiB0cnVlO1xuXHRpZiAoIXNyY191cmxfZXF1YWxfYW5jaG9yKSB7XG5cdFx0c3JjX3VybF9lcXVhbF9hbmNob3IgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJyk7XG5cdH1cblx0Ly8gVGhpcyBpcyBhY3R1YWxseSBmYXN0ZXIgdGhhbiBkb2luZyBVUkwoLi4pLmhyZWZcblx0c3JjX3VybF9lcXVhbF9hbmNob3IuaHJlZiA9IHVybDtcblx0cmV0dXJuIGVsZW1lbnRfc3JjID09PSBzcmNfdXJsX2VxdWFsX2FuY2hvci5ocmVmO1xufVxuXG4vKiogQHBhcmFtIHtzdHJpbmd9IHNyY3NldCAqL1xuZnVuY3Rpb24gc3BsaXRfc3Jjc2V0KHNyY3NldCkge1xuXHRyZXR1cm4gc3Jjc2V0LnNwbGl0KCcsJykubWFwKChzcmMpID0+IHNyYy50cmltKCkuc3BsaXQoJyAnKS5maWx0ZXIoQm9vbGVhbikpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7SFRNTFNvdXJjZUVsZW1lbnQgfCBIVE1MSW1hZ2VFbGVtZW50fSBlbGVtZW50X3NyY3NldFxuICogQHBhcmFtIHtzdHJpbmcgfCB1bmRlZmluZWQgfCBudWxsfSBzcmNzZXRcbiAqIEByZXR1cm5zIHtib29sZWFufVxuICovXG5leHBvcnQgZnVuY3Rpb24gc3Jjc2V0X3VybF9lcXVhbChlbGVtZW50X3NyY3NldCwgc3Jjc2V0KSB7XG5cdGNvbnN0IGVsZW1lbnRfdXJscyA9IHNwbGl0X3NyY3NldChlbGVtZW50X3NyY3NldC5zcmNzZXQpO1xuXHRjb25zdCB1cmxzID0gc3BsaXRfc3Jjc2V0KHNyY3NldCB8fCAnJyk7XG5cblx0cmV0dXJuIChcblx0XHR1cmxzLmxlbmd0aCA9PT0gZWxlbWVudF91cmxzLmxlbmd0aCAmJlxuXHRcdHVybHMuZXZlcnkoXG5cdFx0XHQoW3VybCwgd2lkdGhdLCBpKSA9PlxuXHRcdFx0XHR3aWR0aCA9PT0gZWxlbWVudF91cmxzW2ldWzFdICYmXG5cdFx0XHRcdC8vIFdlIG5lZWQgdG8gdGVzdCBib3RoIHdheXMgYmVjYXVzZSBWaXRlIHdpbGwgY3JlYXRlIGFuIGEgZnVsbCBVUkwgd2l0aFxuXHRcdFx0XHQvLyBgbmV3IFVSTChhc3NldCwgaW1wb3J0Lm1ldGEudXJsKS5ocmVmYCBmb3IgdGhlIGNsaWVudCB3aGVuIGBiYXNlOiAnLi8nYCwgYW5kIHRoZVxuXHRcdFx0XHQvLyByZWxhdGl2ZSBVUkxzIGluc2lkZSBzcmNzZXQgYXJlIG5vdCBhdXRvbWF0aWNhbGx5IHJlc29sdmVkIHRvIGFic29sdXRlIFVSTHMgYnlcblx0XHRcdFx0Ly8gYnJvd3NlcnMgKGluIGNvbnRyYXN0IHRvIGltZy5zcmMpLiBUaGlzIG1lYW5zIGJvdGggU1NSIGFuZCBET00gY29kZSBjb3VsZFxuXHRcdFx0XHQvLyBjb250YWluIHJlbGF0aXZlIG9yIGFic29sdXRlIFVSTHMuXG5cdFx0XHRcdChzcmNfdXJsX2VxdWFsKGVsZW1lbnRfdXJsc1tpXVswXSwgdXJsKSB8fCBzcmNfdXJsX2VxdWFsKHVybCwgZWxlbWVudF91cmxzW2ldWzBdKSlcblx0XHQpXG5cdCk7XG59XG5cbi8qKiBAcmV0dXJucyB7Ym9vbGVhbn0gKi9cbmV4cG9ydCBmdW5jdGlvbiBub3RfZXF1YWwoYSwgYikge1xuXHRyZXR1cm4gYSAhPSBhID8gYiA9PSBiIDogYSAhPT0gYjtcbn1cblxuLyoqIEByZXR1cm5zIHtib29sZWFufSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGlzX2VtcHR5KG9iaikge1xuXHRyZXR1cm4gT2JqZWN0LmtleXMob2JqKS5sZW5ndGggPT09IDA7XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZV9zdG9yZShzdG9yZSwgbmFtZSkge1xuXHRpZiAoc3RvcmUgIT0gbnVsbCAmJiB0eXBlb2Ygc3RvcmUuc3Vic2NyaWJlICE9PSAnZnVuY3Rpb24nKSB7XG5cdFx0dGhyb3cgbmV3IEVycm9yKGAnJHtuYW1lfScgaXMgbm90IGEgc3RvcmUgd2l0aCBhICdzdWJzY3JpYmUnIG1ldGhvZGApO1xuXHR9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdWJzY3JpYmUoc3RvcmUsIC4uLmNhbGxiYWNrcykge1xuXHRpZiAoc3RvcmUgPT0gbnVsbCkge1xuXHRcdGZvciAoY29uc3QgY2FsbGJhY2sgb2YgY2FsbGJhY2tzKSB7XG5cdFx0XHRjYWxsYmFjayh1bmRlZmluZWQpO1xuXHRcdH1cblx0XHRyZXR1cm4gbm9vcDtcblx0fVxuXHRjb25zdCB1bnN1YiA9IHN0b3JlLnN1YnNjcmliZSguLi5jYWxsYmFja3MpO1xuXHRyZXR1cm4gdW5zdWIudW5zdWJzY3JpYmUgPyAoKSA9PiB1bnN1Yi51bnN1YnNjcmliZSgpIDogdW5zdWI7XG59XG5cbi8qKlxuICogR2V0IHRoZSBjdXJyZW50IHZhbHVlIGZyb20gYSBzdG9yZSBieSBzdWJzY3JpYmluZyBhbmQgaW1tZWRpYXRlbHkgdW5zdWJzY3JpYmluZy5cbiAqXG4gKiBodHRwczovL3N2ZWx0ZS5kZXYvZG9jcy9zdmVsdGUtc3RvcmUjZ2V0XG4gKiBAdGVtcGxhdGUgVFxuICogQHBhcmFtIHtpbXBvcnQoJy4uL3N0b3JlL3B1YmxpYy5qcycpLlJlYWRhYmxlPFQ+fSBzdG9yZVxuICogQHJldHVybnMge1R9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRfc3RvcmVfdmFsdWUoc3RvcmUpIHtcblx0bGV0IHZhbHVlO1xuXHRzdWJzY3JpYmUoc3RvcmUsIChfKSA9PiAodmFsdWUgPSBfKSkoKTtcblx0cmV0dXJuIHZhbHVlO1xufVxuXG4vKiogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gY29tcG9uZW50X3N1YnNjcmliZShjb21wb25lbnQsIHN0b3JlLCBjYWxsYmFjaykge1xuXHRjb21wb25lbnQuJCQub25fZGVzdHJveS5wdXNoKHN1YnNjcmliZShzdG9yZSwgY2FsbGJhY2spKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZV9zbG90KGRlZmluaXRpb24sIGN0eCwgJCRzY29wZSwgZm4pIHtcblx0aWYgKGRlZmluaXRpb24pIHtcblx0XHRjb25zdCBzbG90X2N0eCA9IGdldF9zbG90X2NvbnRleHQoZGVmaW5pdGlvbiwgY3R4LCAkJHNjb3BlLCBmbik7XG5cdFx0cmV0dXJuIGRlZmluaXRpb25bMF0oc2xvdF9jdHgpO1xuXHR9XG59XG5cbmZ1bmN0aW9uIGdldF9zbG90X2NvbnRleHQoZGVmaW5pdGlvbiwgY3R4LCAkJHNjb3BlLCBmbikge1xuXHRyZXR1cm4gZGVmaW5pdGlvblsxXSAmJiBmbiA/IGFzc2lnbigkJHNjb3BlLmN0eC5zbGljZSgpLCBkZWZpbml0aW9uWzFdKGZuKGN0eCkpKSA6ICQkc2NvcGUuY3R4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0X3Nsb3RfY2hhbmdlcyhkZWZpbml0aW9uLCAkJHNjb3BlLCBkaXJ0eSwgZm4pIHtcblx0aWYgKGRlZmluaXRpb25bMl0gJiYgZm4pIHtcblx0XHRjb25zdCBsZXRzID0gZGVmaW5pdGlvblsyXShmbihkaXJ0eSkpO1xuXHRcdGlmICgkJHNjb3BlLmRpcnR5ID09PSB1bmRlZmluZWQpIHtcblx0XHRcdHJldHVybiBsZXRzO1xuXHRcdH1cblx0XHRpZiAodHlwZW9mIGxldHMgPT09ICdvYmplY3QnKSB7XG5cdFx0XHRjb25zdCBtZXJnZWQgPSBbXTtcblx0XHRcdGNvbnN0IGxlbiA9IE1hdGgubWF4KCQkc2NvcGUuZGlydHkubGVuZ3RoLCBsZXRzLmxlbmd0aCk7XG5cdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGxlbjsgaSArPSAxKSB7XG5cdFx0XHRcdG1lcmdlZFtpXSA9ICQkc2NvcGUuZGlydHlbaV0gfCBsZXRzW2ldO1xuXHRcdFx0fVxuXHRcdFx0cmV0dXJuIG1lcmdlZDtcblx0XHR9XG5cdFx0cmV0dXJuICQkc2NvcGUuZGlydHkgfCBsZXRzO1xuXHR9XG5cdHJldHVybiAkJHNjb3BlLmRpcnR5O1xufVxuXG4vKiogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlX3Nsb3RfYmFzZShcblx0c2xvdCxcblx0c2xvdF9kZWZpbml0aW9uLFxuXHRjdHgsXG5cdCQkc2NvcGUsXG5cdHNsb3RfY2hhbmdlcyxcblx0Z2V0X3Nsb3RfY29udGV4dF9mblxuKSB7XG5cdGlmIChzbG90X2NoYW5nZXMpIHtcblx0XHRjb25zdCBzbG90X2NvbnRleHQgPSBnZXRfc2xvdF9jb250ZXh0KHNsb3RfZGVmaW5pdGlvbiwgY3R4LCAkJHNjb3BlLCBnZXRfc2xvdF9jb250ZXh0X2ZuKTtcblx0XHRzbG90LnAoc2xvdF9jb250ZXh0LCBzbG90X2NoYW5nZXMpO1xuXHR9XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiB1cGRhdGVfc2xvdChcblx0c2xvdCxcblx0c2xvdF9kZWZpbml0aW9uLFxuXHRjdHgsXG5cdCQkc2NvcGUsXG5cdGRpcnR5LFxuXHRnZXRfc2xvdF9jaGFuZ2VzX2ZuLFxuXHRnZXRfc2xvdF9jb250ZXh0X2ZuXG4pIHtcblx0Y29uc3Qgc2xvdF9jaGFuZ2VzID0gZ2V0X3Nsb3RfY2hhbmdlcyhzbG90X2RlZmluaXRpb24sICQkc2NvcGUsIGRpcnR5LCBnZXRfc2xvdF9jaGFuZ2VzX2ZuKTtcblx0dXBkYXRlX3Nsb3RfYmFzZShzbG90LCBzbG90X2RlZmluaXRpb24sIGN0eCwgJCRzY29wZSwgc2xvdF9jaGFuZ2VzLCBnZXRfc2xvdF9jb250ZXh0X2ZuKTtcbn1cblxuLyoqIEByZXR1cm5zIHthbnlbXSB8IC0xfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldF9hbGxfZGlydHlfZnJvbV9zY29wZSgkJHNjb3BlKSB7XG5cdGlmICgkJHNjb3BlLmN0eC5sZW5ndGggPiAzMikge1xuXHRcdGNvbnN0IGRpcnR5ID0gW107XG5cdFx0Y29uc3QgbGVuZ3RoID0gJCRzY29wZS5jdHgubGVuZ3RoIC8gMzI7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuXHRcdFx0ZGlydHlbaV0gPSAtMTtcblx0XHR9XG5cdFx0cmV0dXJuIGRpcnR5O1xuXHR9XG5cdHJldHVybiAtMTtcbn1cblxuLyoqIEByZXR1cm5zIHt7fX0gKi9cbmV4cG9ydCBmdW5jdGlvbiBleGNsdWRlX2ludGVybmFsX3Byb3BzKHByb3BzKSB7XG5cdGNvbnN0IHJlc3VsdCA9IHt9O1xuXHRmb3IgKGNvbnN0IGsgaW4gcHJvcHMpIGlmIChrWzBdICE9PSAnJCcpIHJlc3VsdFtrXSA9IHByb3BzW2tdO1xuXHRyZXR1cm4gcmVzdWx0O1xufVxuXG4vKiogQHJldHVybnMge3t9fSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVfcmVzdF9wcm9wcyhwcm9wcywga2V5cykge1xuXHRjb25zdCByZXN0ID0ge307XG5cdGtleXMgPSBuZXcgU2V0KGtleXMpO1xuXHRmb3IgKGNvbnN0IGsgaW4gcHJvcHMpIGlmICgha2V5cy5oYXMoaykgJiYga1swXSAhPT0gJyQnKSByZXN0W2tdID0gcHJvcHNba107XG5cdHJldHVybiByZXN0O1xufVxuXG4vKiogQHJldHVybnMge3t9fSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVfc2xvdHMoc2xvdHMpIHtcblx0Y29uc3QgcmVzdWx0ID0ge307XG5cdGZvciAoY29uc3Qga2V5IGluIHNsb3RzKSB7XG5cdFx0cmVzdWx0W2tleV0gPSB0cnVlO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59XG5cbi8qKiBAcmV0dXJucyB7KHRoaXM6IGFueSwgLi4uYXJnczogYW55W10pID0+IHZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gb25jZShmbikge1xuXHRsZXQgcmFuID0gZmFsc2U7XG5cdHJldHVybiBmdW5jdGlvbiAoLi4uYXJncykge1xuXHRcdGlmIChyYW4pIHJldHVybjtcblx0XHRyYW4gPSB0cnVlO1xuXHRcdGZuLmNhbGwodGhpcywgLi4uYXJncyk7XG5cdH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBudWxsX3RvX2VtcHR5KHZhbHVlKSB7XG5cdHJldHVybiB2YWx1ZSA9PSBudWxsID8gJycgOiB2YWx1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldF9zdG9yZV92YWx1ZShzdG9yZSwgcmV0LCB2YWx1ZSkge1xuXHRzdG9yZS5zZXQodmFsdWUpO1xuXHRyZXR1cm4gcmV0O1xufVxuXG5leHBvcnQgY29uc3QgaGFzX3Byb3AgPSAob2JqLCBwcm9wKSA9PiBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGFjdGlvbl9kZXN0cm95ZXIoYWN0aW9uX3Jlc3VsdCkge1xuXHRyZXR1cm4gYWN0aW9uX3Jlc3VsdCAmJiBpc19mdW5jdGlvbihhY3Rpb25fcmVzdWx0LmRlc3Ryb3kpID8gYWN0aW9uX3Jlc3VsdC5kZXN0cm95IDogbm9vcDtcbn1cblxuLyoqIEBwYXJhbSB7bnVtYmVyIHwgc3RyaW5nfSB2YWx1ZVxuICogQHJldHVybnMge1tudW1iZXIsIHN0cmluZ119XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzcGxpdF9jc3NfdW5pdCh2YWx1ZSkge1xuXHRjb25zdCBzcGxpdCA9IHR5cGVvZiB2YWx1ZSA9PT0gJ3N0cmluZycgJiYgdmFsdWUubWF0Y2goL15cXHMqKC0/W1xcZC5dKykoW15cXHNdKilcXHMqJC8pO1xuXHRyZXR1cm4gc3BsaXQgPyBbcGFyc2VGbG9hdChzcGxpdFsxXSksIHNwbGl0WzJdIHx8ICdweCddIDogWy8qKiBAdHlwZSB7bnVtYmVyfSAqLyAodmFsdWUpLCAncHgnXTtcbn1cblxuZXhwb3J0IGNvbnN0IGNvbnRlbnRlZGl0YWJsZV90cnV0aHlfdmFsdWVzID0gWycnLCB0cnVlLCAxLCAndHJ1ZScsICdjb250ZW50ZWRpdGFibGUnXTtcbiIsICIvKiogQHR5cGUge3R5cGVvZiBnbG9iYWxUaGlzfSAqL1xuZXhwb3J0IGNvbnN0IGdsb2JhbHMgPVxuXHR0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJ1xuXHRcdD8gd2luZG93XG5cdFx0OiB0eXBlb2YgZ2xvYmFsVGhpcyAhPT0gJ3VuZGVmaW5lZCdcblx0XHQ/IGdsb2JhbFRoaXNcblx0XHQ6IC8vIEB0cy1pZ25vcmUgTm9kZSB0eXBpbmdzIGhhdmUgdGhpc1xuXHRcdCAgZ2xvYmFsO1xuIiwgImltcG9ydCB7IGdsb2JhbHMgfSBmcm9tICcuL2dsb2JhbHMuanMnO1xuXG4vKipcbiAqIFJlc2l6ZSBvYnNlcnZlciBzaW5nbGV0b24uXG4gKiBPbmUgbGlzdGVuZXIgcGVyIGVsZW1lbnQgb25seSFcbiAqIGh0dHBzOi8vZ3JvdXBzLmdvb2dsZS5jb20vYS9jaHJvbWl1bS5vcmcvZy9ibGluay1kZXYvYy96Nmllbk9OVWI1QS9tL0Y1LVZjVVp0QkFBSlxuICovXG5leHBvcnQgY2xhc3MgUmVzaXplT2JzZXJ2ZXJTaW5nbGV0b24ge1xuXHQvKipcblx0ICogQHByaXZhdGVcblx0ICogQHJlYWRvbmx5XG5cdCAqIEB0eXBlIHtXZWFrTWFwPEVsZW1lbnQsIGltcG9ydCgnLi9wcml2YXRlLmpzJykuTGlzdGVuZXI+fVxuXHQgKi9cblx0X2xpc3RlbmVycyA9ICdXZWFrTWFwJyBpbiBnbG9iYWxzID8gbmV3IFdlYWtNYXAoKSA6IHVuZGVmaW5lZDtcblxuXHQvKipcblx0ICogQHByaXZhdGVcblx0ICogQHR5cGUge1Jlc2l6ZU9ic2VydmVyfVxuXHQgKi9cblx0X29ic2VydmVyID0gdW5kZWZpbmVkO1xuXG5cdC8qKiBAdHlwZSB7UmVzaXplT2JzZXJ2ZXJPcHRpb25zfSAqL1xuXHRvcHRpb25zO1xuXG5cdC8qKiBAcGFyYW0ge1Jlc2l6ZU9ic2VydmVyT3B0aW9uc30gb3B0aW9ucyAqL1xuXHRjb25zdHJ1Y3RvcihvcHRpb25zKSB7XG5cdFx0dGhpcy5vcHRpb25zID0gb3B0aW9ucztcblx0fVxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge0VsZW1lbnR9IGVsZW1lbnRcblx0ICogQHBhcmFtIHtpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLkxpc3RlbmVyfSBsaXN0ZW5lclxuXHQgKiBAcmV0dXJucyB7KCkgPT4gdm9pZH1cblx0ICovXG5cdG9ic2VydmUoZWxlbWVudCwgbGlzdGVuZXIpIHtcblx0XHR0aGlzLl9saXN0ZW5lcnMuc2V0KGVsZW1lbnQsIGxpc3RlbmVyKTtcblx0XHR0aGlzLl9nZXRPYnNlcnZlcigpLm9ic2VydmUoZWxlbWVudCwgdGhpcy5vcHRpb25zKTtcblx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0dGhpcy5fbGlzdGVuZXJzLmRlbGV0ZShlbGVtZW50KTtcblx0XHRcdHRoaXMuX29ic2VydmVyLnVub2JzZXJ2ZShlbGVtZW50KTsgLy8gdGhpcyBsaW5lIGNhbiBwcm9iYWJseSBiZSByZW1vdmVkXG5cdFx0fTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcHJpdmF0ZVxuXHQgKi9cblx0X2dldE9ic2VydmVyKCkge1xuXHRcdHJldHVybiAoXG5cdFx0XHR0aGlzLl9vYnNlcnZlciA/P1xuXHRcdFx0KHRoaXMuX29ic2VydmVyID0gbmV3IFJlc2l6ZU9ic2VydmVyKChlbnRyaWVzKSA9PiB7XG5cdFx0XHRcdGZvciAoY29uc3QgZW50cnkgb2YgZW50cmllcykge1xuXHRcdFx0XHRcdFJlc2l6ZU9ic2VydmVyU2luZ2xldG9uLmVudHJpZXMuc2V0KGVudHJ5LnRhcmdldCwgZW50cnkpO1xuXHRcdFx0XHRcdHRoaXMuX2xpc3RlbmVycy5nZXQoZW50cnkudGFyZ2V0KT8uKGVudHJ5KTtcblx0XHRcdFx0fVxuXHRcdFx0fSkpXG5cdFx0KTtcblx0fVxufVxuXG4vLyBOZWVkcyB0byBiZSB3cml0dGVuIGxpa2UgdGhpcyB0byBwYXNzIHRoZSB0cmVlLXNoYWtlLXRlc3RcblJlc2l6ZU9ic2VydmVyU2luZ2xldG9uLmVudHJpZXMgPSAnV2Vha01hcCcgaW4gZ2xvYmFscyA/IG5ldyBXZWFrTWFwKCkgOiB1bmRlZmluZWQ7XG4iLCAiaW1wb3J0IHsgY29udGVudGVkaXRhYmxlX3RydXRoeV92YWx1ZXMsIGhhc19wcm9wIH0gZnJvbSAnLi91dGlscy5qcyc7XG5cbmltcG9ydCB7IFJlc2l6ZU9ic2VydmVyU2luZ2xldG9uIH0gZnJvbSAnLi9SZXNpemVPYnNlcnZlclNpbmdsZXRvbi5qcyc7XG5cbi8vIFRyYWNrIHdoaWNoIG5vZGVzIGFyZSBjbGFpbWVkIGR1cmluZyBoeWRyYXRpb24uIFVuY2xhaW1lZCBub2RlcyBjYW4gdGhlbiBiZSByZW1vdmVkIGZyb20gdGhlIERPTVxuLy8gYXQgdGhlIGVuZCBvZiBoeWRyYXRpb24gd2l0aG91dCB0b3VjaGluZyB0aGUgcmVtYWluaW5nIG5vZGVzLlxubGV0IGlzX2h5ZHJhdGluZyA9IGZhbHNlO1xuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gc3RhcnRfaHlkcmF0aW5nKCkge1xuXHRpc19oeWRyYXRpbmcgPSB0cnVlO1xufVxuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gZW5kX2h5ZHJhdGluZygpIHtcblx0aXNfaHlkcmF0aW5nID0gZmFsc2U7XG59XG5cbi8qKlxuICogQHBhcmFtIHtudW1iZXJ9IGxvd1xuICogQHBhcmFtIHtudW1iZXJ9IGhpZ2hcbiAqIEBwYXJhbSB7KGluZGV4OiBudW1iZXIpID0+IG51bWJlcn0ga2V5XG4gKiBAcGFyYW0ge251bWJlcn0gdmFsdWVcbiAqIEByZXR1cm5zIHtudW1iZXJ9XG4gKi9cbmZ1bmN0aW9uIHVwcGVyX2JvdW5kKGxvdywgaGlnaCwga2V5LCB2YWx1ZSkge1xuXHQvLyBSZXR1cm4gZmlyc3QgaW5kZXggb2YgdmFsdWUgbGFyZ2VyIHRoYW4gaW5wdXQgdmFsdWUgaW4gdGhlIHJhbmdlIFtsb3csIGhpZ2gpXG5cdHdoaWxlIChsb3cgPCBoaWdoKSB7XG5cdFx0Y29uc3QgbWlkID0gbG93ICsgKChoaWdoIC0gbG93KSA+PiAxKTtcblx0XHRpZiAoa2V5KG1pZCkgPD0gdmFsdWUpIHtcblx0XHRcdGxvdyA9IG1pZCArIDE7XG5cdFx0fSBlbHNlIHtcblx0XHRcdGhpZ2ggPSBtaWQ7XG5cdFx0fVxuXHR9XG5cdHJldHVybiBsb3c7XG59XG5cbi8qKlxuICogQHBhcmFtIHtOb2RlRXh9IHRhcmdldFxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmZ1bmN0aW9uIGluaXRfaHlkcmF0ZSh0YXJnZXQpIHtcblx0aWYgKHRhcmdldC5oeWRyYXRlX2luaXQpIHJldHVybjtcblx0dGFyZ2V0Lmh5ZHJhdGVfaW5pdCA9IHRydWU7XG5cdC8vIFdlIGtub3cgdGhhdCBhbGwgY2hpbGRyZW4gaGF2ZSBjbGFpbV9vcmRlciB2YWx1ZXMgc2luY2UgdGhlIHVuY2xhaW1lZCBoYXZlIGJlZW4gZGV0YWNoZWQgaWYgdGFyZ2V0IGlzIG5vdCA8aGVhZD5cblxuXHRsZXQgY2hpbGRyZW4gPSAvKiogQHR5cGUge0FycmF5TGlrZTxOb2RlRXgyPn0gKi8gKHRhcmdldC5jaGlsZE5vZGVzKTtcblx0Ly8gSWYgdGFyZ2V0IGlzIDxoZWFkPiwgdGhlcmUgbWF5IGJlIGNoaWxkcmVuIHdpdGhvdXQgY2xhaW1fb3JkZXJcblx0aWYgKHRhcmdldC5ub2RlTmFtZSA9PT0gJ0hFQUQnKSB7XG5cdFx0Y29uc3QgbXlfY2hpbGRyZW4gPSBbXTtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRjb25zdCBub2RlID0gY2hpbGRyZW5baV07XG5cdFx0XHRpZiAobm9kZS5jbGFpbV9vcmRlciAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdG15X2NoaWxkcmVuLnB1c2gobm9kZSk7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGNoaWxkcmVuID0gbXlfY2hpbGRyZW47XG5cdH1cblx0Lypcblx0ICogUmVvcmRlciBjbGFpbWVkIGNoaWxkcmVuIG9wdGltYWxseS5cblx0ICogV2UgY2FuIHJlb3JkZXIgY2xhaW1lZCBjaGlsZHJlbiBvcHRpbWFsbHkgYnkgZmluZGluZyB0aGUgbG9uZ2VzdCBzdWJzZXF1ZW5jZSBvZlxuXHQgKiBub2RlcyB0aGF0IGFyZSBhbHJlYWR5IGNsYWltZWQgaW4gb3JkZXIgYW5kIG9ubHkgbW92aW5nIHRoZSByZXN0LiBUaGUgbG9uZ2VzdFxuXHQgKiBzdWJzZXF1ZW5jZSBvZiBub2RlcyB0aGF0IGFyZSBjbGFpbWVkIGluIG9yZGVyIGNhbiBiZSBmb3VuZCBieVxuXHQgKiBjb21wdXRpbmcgdGhlIGxvbmdlc3QgaW5jcmVhc2luZyBzdWJzZXF1ZW5jZSBvZiAuY2xhaW1fb3JkZXIgdmFsdWVzLlxuXHQgKlxuXHQgKiBUaGlzIGFsZ29yaXRobSBpcyBvcHRpbWFsIGluIGdlbmVyYXRpbmcgdGhlIGxlYXN0IGFtb3VudCBvZiByZW9yZGVyIG9wZXJhdGlvbnNcblx0ICogcG9zc2libGUuXG5cdCAqXG5cdCAqIFByb29mOlxuXHQgKiBXZSBrbm93IHRoYXQsIGdpdmVuIGEgc2V0IG9mIHJlb3JkZXJpbmcgb3BlcmF0aW9ucywgdGhlIG5vZGVzIHRoYXQgZG8gbm90IG1vdmVcblx0ICogYWx3YXlzIGZvcm0gYW4gaW5jcmVhc2luZyBzdWJzZXF1ZW5jZSwgc2luY2UgdGhleSBkbyBub3QgbW92ZSBhbW9uZyBlYWNoIG90aGVyXG5cdCAqIG1lYW5pbmcgdGhhdCB0aGV5IG11c3QgYmUgYWxyZWFkeSBvcmRlcmVkIGFtb25nIGVhY2ggb3RoZXIuIFRodXMsIHRoZSBtYXhpbWFsXG5cdCAqIHNldCBvZiBub2RlcyB0aGF0IGRvIG5vdCBtb3ZlIGZvcm0gYSBsb25nZXN0IGluY3JlYXNpbmcgc3Vic2VxdWVuY2UuXG5cdCAqL1xuXHQvLyBDb21wdXRlIGxvbmdlc3QgaW5jcmVhc2luZyBzdWJzZXF1ZW5jZVxuXHQvLyBtOiBzdWJzZXF1ZW5jZSBsZW5ndGggaiA9PiBpbmRleCBrIG9mIHNtYWxsZXN0IHZhbHVlIHRoYXQgZW5kcyBhbiBpbmNyZWFzaW5nIHN1YnNlcXVlbmNlIG9mIGxlbmd0aCBqXG5cdGNvbnN0IG0gPSBuZXcgSW50MzJBcnJheShjaGlsZHJlbi5sZW5ndGggKyAxKTtcblx0Ly8gUHJlZGVjZXNzb3IgaW5kaWNlcyArIDFcblx0Y29uc3QgcCA9IG5ldyBJbnQzMkFycmF5KGNoaWxkcmVuLmxlbmd0aCk7XG5cdG1bMF0gPSAtMTtcblx0bGV0IGxvbmdlc3QgPSAwO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IGNoaWxkcmVuLmxlbmd0aDsgaSsrKSB7XG5cdFx0Y29uc3QgY3VycmVudCA9IGNoaWxkcmVuW2ldLmNsYWltX29yZGVyO1xuXHRcdC8vIEZpbmQgdGhlIGxhcmdlc3Qgc3Vic2VxdWVuY2UgbGVuZ3RoIHN1Y2ggdGhhdCBpdCBlbmRzIGluIGEgdmFsdWUgbGVzcyB0aGFuIG91ciBjdXJyZW50IHZhbHVlXG5cdFx0Ly8gdXBwZXJfYm91bmQgcmV0dXJucyBmaXJzdCBncmVhdGVyIHZhbHVlLCBzbyB3ZSBzdWJ0cmFjdCBvbmVcblx0XHQvLyB3aXRoIGZhc3QgcGF0aCBmb3Igd2hlbiB3ZSBhcmUgb24gdGhlIGN1cnJlbnQgbG9uZ2VzdCBzdWJzZXF1ZW5jZVxuXHRcdGNvbnN0IHNlcV9sZW4gPVxuXHRcdFx0KGxvbmdlc3QgPiAwICYmIGNoaWxkcmVuW21bbG9uZ2VzdF1dLmNsYWltX29yZGVyIDw9IGN1cnJlbnRcblx0XHRcdFx0PyBsb25nZXN0ICsgMVxuXHRcdFx0XHQ6IHVwcGVyX2JvdW5kKDEsIGxvbmdlc3QsIChpZHgpID0+IGNoaWxkcmVuW21baWR4XV0uY2xhaW1fb3JkZXIsIGN1cnJlbnQpKSAtIDE7XG5cdFx0cFtpXSA9IG1bc2VxX2xlbl0gKyAxO1xuXHRcdGNvbnN0IG5ld19sZW4gPSBzZXFfbGVuICsgMTtcblx0XHQvLyBXZSBjYW4gZ3VhcmFudGVlIHRoYXQgY3VycmVudCBpcyB0aGUgc21hbGxlc3QgdmFsdWUuIE90aGVyd2lzZSwgd2Ugd291bGQgaGF2ZSBnZW5lcmF0ZWQgYSBsb25nZXIgc2VxdWVuY2UuXG5cdFx0bVtuZXdfbGVuXSA9IGk7XG5cdFx0bG9uZ2VzdCA9IE1hdGgubWF4KG5ld19sZW4sIGxvbmdlc3QpO1xuXHR9XG5cdC8vIFRoZSBsb25nZXN0IGluY3JlYXNpbmcgc3Vic2VxdWVuY2Ugb2Ygbm9kZXMgKGluaXRpYWxseSByZXZlcnNlZClcblxuXHQvKipcblx0ICogQHR5cGUge05vZGVFeDJbXX1cblx0ICovXG5cdGNvbnN0IGxpcyA9IFtdO1xuXHQvLyBUaGUgcmVzdCBvZiB0aGUgbm9kZXMsIG5vZGVzIHRoYXQgd2lsbCBiZSBtb3ZlZFxuXG5cdC8qKlxuXHQgKiBAdHlwZSB7Tm9kZUV4MltdfVxuXHQgKi9cblx0Y29uc3QgdG9fbW92ZSA9IFtdO1xuXHRsZXQgbGFzdCA9IGNoaWxkcmVuLmxlbmd0aCAtIDE7XG5cdGZvciAobGV0IGN1ciA9IG1bbG9uZ2VzdF0gKyAxOyBjdXIgIT0gMDsgY3VyID0gcFtjdXIgLSAxXSkge1xuXHRcdGxpcy5wdXNoKGNoaWxkcmVuW2N1ciAtIDFdKTtcblx0XHRmb3IgKDsgbGFzdCA+PSBjdXI7IGxhc3QtLSkge1xuXHRcdFx0dG9fbW92ZS5wdXNoKGNoaWxkcmVuW2xhc3RdKTtcblx0XHR9XG5cdFx0bGFzdC0tO1xuXHR9XG5cdGZvciAoOyBsYXN0ID49IDA7IGxhc3QtLSkge1xuXHRcdHRvX21vdmUucHVzaChjaGlsZHJlbltsYXN0XSk7XG5cdH1cblx0bGlzLnJldmVyc2UoKTtcblx0Ly8gV2Ugc29ydCB0aGUgbm9kZXMgYmVpbmcgbW92ZWQgdG8gZ3VhcmFudGVlIHRoYXQgdGhlaXIgaW5zZXJ0aW9uIG9yZGVyIG1hdGNoZXMgdGhlIGNsYWltIG9yZGVyXG5cdHRvX21vdmUuc29ydCgoYSwgYikgPT4gYS5jbGFpbV9vcmRlciAtIGIuY2xhaW1fb3JkZXIpO1xuXHQvLyBGaW5hbGx5LCB3ZSBtb3ZlIHRoZSBub2Rlc1xuXHRmb3IgKGxldCBpID0gMCwgaiA9IDA7IGkgPCB0b19tb3ZlLmxlbmd0aDsgaSsrKSB7XG5cdFx0d2hpbGUgKGogPCBsaXMubGVuZ3RoICYmIHRvX21vdmVbaV0uY2xhaW1fb3JkZXIgPj0gbGlzW2pdLmNsYWltX29yZGVyKSB7XG5cdFx0XHRqKys7XG5cdFx0fVxuXHRcdGNvbnN0IGFuY2hvciA9IGogPCBsaXMubGVuZ3RoID8gbGlzW2pdIDogbnVsbDtcblx0XHR0YXJnZXQuaW5zZXJ0QmVmb3JlKHRvX21vdmVbaV0sIGFuY2hvcik7XG5cdH1cbn1cblxuLyoqXG4gKiBAcGFyYW0ge05vZGV9IHRhcmdldFxuICogQHBhcmFtIHtOb2RlfSBub2RlXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFwcGVuZCh0YXJnZXQsIG5vZGUpIHtcblx0dGFyZ2V0LmFwcGVuZENoaWxkKG5vZGUpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7Tm9kZX0gdGFyZ2V0XG4gKiBAcGFyYW0ge3N0cmluZ30gc3R5bGVfc2hlZXRfaWRcbiAqIEBwYXJhbSB7c3RyaW5nfSBzdHlsZXNcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gYXBwZW5kX3N0eWxlcyh0YXJnZXQsIHN0eWxlX3NoZWV0X2lkLCBzdHlsZXMpIHtcblx0Y29uc3QgYXBwZW5kX3N0eWxlc190byA9IGdldF9yb290X2Zvcl9zdHlsZSh0YXJnZXQpO1xuXHRpZiAoIWFwcGVuZF9zdHlsZXNfdG8uZ2V0RWxlbWVudEJ5SWQoc3R5bGVfc2hlZXRfaWQpKSB7XG5cdFx0Y29uc3Qgc3R5bGUgPSBlbGVtZW50KCdzdHlsZScpO1xuXHRcdHN0eWxlLmlkID0gc3R5bGVfc2hlZXRfaWQ7XG5cdFx0c3R5bGUudGV4dENvbnRlbnQgPSBzdHlsZXM7XG5cdFx0YXBwZW5kX3N0eWxlc2hlZXQoYXBwZW5kX3N0eWxlc190bywgc3R5bGUpO1xuXHR9XG59XG5cbi8qKlxuICogQHBhcmFtIHtOb2RlfSBub2RlXG4gKiBAcmV0dXJucyB7U2hhZG93Um9vdCB8IERvY3VtZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gZ2V0X3Jvb3RfZm9yX3N0eWxlKG5vZGUpIHtcblx0aWYgKCFub2RlKSByZXR1cm4gZG9jdW1lbnQ7XG5cdGNvbnN0IHJvb3QgPSBub2RlLmdldFJvb3ROb2RlID8gbm9kZS5nZXRSb290Tm9kZSgpIDogbm9kZS5vd25lckRvY3VtZW50O1xuXHRpZiAocm9vdCAmJiAvKiogQHR5cGUge1NoYWRvd1Jvb3R9ICovIChyb290KS5ob3N0KSB7XG5cdFx0cmV0dXJuIC8qKiBAdHlwZSB7U2hhZG93Um9vdH0gKi8gKHJvb3QpO1xuXHR9XG5cdHJldHVybiBub2RlLm93bmVyRG9jdW1lbnQ7XG59XG5cbi8qKlxuICogQHBhcmFtIHtOb2RlfSBub2RlXG4gKiBAcmV0dXJucyB7Q1NTU3R5bGVTaGVldH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFwcGVuZF9lbXB0eV9zdHlsZXNoZWV0KG5vZGUpIHtcblx0Y29uc3Qgc3R5bGVfZWxlbWVudCA9IGVsZW1lbnQoJ3N0eWxlJyk7XG5cdC8vIEZvciB0cmFuc2l0aW9ucyB0byB3b3JrIHdpdGhvdXQgJ3N0eWxlLXNyYzogdW5zYWZlLWlubGluZScgQ29udGVudCBTZWN1cml0eSBQb2xpY3ksXG5cdC8vIHRoZXNlIGVtcHR5IHRhZ3MgbmVlZCB0byBiZSBhbGxvd2VkIHdpdGggYSBoYXNoIGFzIGEgd29ya2Fyb3VuZCB1bnRpbCB3ZSBtb3ZlIHRvIHRoZSBXZWIgQW5pbWF0aW9ucyBBUEkuXG5cdC8vIFVzaW5nIHRoZSBoYXNoIGZvciB0aGUgZW1wdHkgc3RyaW5nIChmb3IgYW4gZW1wdHkgdGFnKSB3b3JrcyBpbiBhbGwgYnJvd3NlcnMgZXhjZXB0IFNhZmFyaS5cblx0Ly8gU28gYXMgYSB3b3JrYXJvdW5kIGZvciB0aGUgd29ya2Fyb3VuZCwgd2hlbiB3ZSBhcHBlbmQgZW1wdHkgc3R5bGUgdGFncyB3ZSBzZXQgdGhlaXIgY29udGVudCB0byAvKiBlbXB0eSAqLy5cblx0Ly8gVGhlIGhhc2ggJ3NoYTI1Ni05T2xOTzBETkVlYVZ6SEw0Ulp3Q0xzQkhBOFdCUTh0b0JwLzRGNVhWMm5jPScgd2lsbCB0aGVuIHdvcmsgZXZlbiBpbiBTYWZhcmkuXG5cdHN0eWxlX2VsZW1lbnQudGV4dENvbnRlbnQgPSAnLyogZW1wdHkgKi8nO1xuXHRhcHBlbmRfc3R5bGVzaGVldChnZXRfcm9vdF9mb3Jfc3R5bGUobm9kZSksIHN0eWxlX2VsZW1lbnQpO1xuXHRyZXR1cm4gc3R5bGVfZWxlbWVudC5zaGVldDtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge1NoYWRvd1Jvb3QgfCBEb2N1bWVudH0gbm9kZVxuICogQHBhcmFtIHtIVE1MU3R5bGVFbGVtZW50fSBzdHlsZVxuICogQHJldHVybnMge0NTU1N0eWxlU2hlZXR9XG4gKi9cbmZ1bmN0aW9uIGFwcGVuZF9zdHlsZXNoZWV0KG5vZGUsIHN0eWxlKSB7XG5cdGFwcGVuZCgvKiogQHR5cGUge0RvY3VtZW50fSAqLyAobm9kZSkuaGVhZCB8fCBub2RlLCBzdHlsZSk7XG5cdHJldHVybiBzdHlsZS5zaGVldDtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge05vZGVFeH0gdGFyZ2V0XG4gKiBAcGFyYW0ge05vZGVFeH0gbm9kZVxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhcHBlbmRfaHlkcmF0aW9uKHRhcmdldCwgbm9kZSkge1xuXHRpZiAoaXNfaHlkcmF0aW5nKSB7XG5cdFx0aW5pdF9oeWRyYXRlKHRhcmdldCk7XG5cdFx0aWYgKFxuXHRcdFx0dGFyZ2V0LmFjdHVhbF9lbmRfY2hpbGQgPT09IHVuZGVmaW5lZCB8fFxuXHRcdFx0KHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkICE9PSBudWxsICYmIHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkLnBhcmVudE5vZGUgIT09IHRhcmdldClcblx0XHQpIHtcblx0XHRcdHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkID0gdGFyZ2V0LmZpcnN0Q2hpbGQ7XG5cdFx0fVxuXHRcdC8vIFNraXAgbm9kZXMgb2YgdW5kZWZpbmVkIG9yZGVyaW5nXG5cdFx0d2hpbGUgKHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkICE9PSBudWxsICYmIHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkLmNsYWltX29yZGVyID09PSB1bmRlZmluZWQpIHtcblx0XHRcdHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkID0gdGFyZ2V0LmFjdHVhbF9lbmRfY2hpbGQubmV4dFNpYmxpbmc7XG5cdFx0fVxuXHRcdGlmIChub2RlICE9PSB0YXJnZXQuYWN0dWFsX2VuZF9jaGlsZCkge1xuXHRcdFx0Ly8gV2Ugb25seSBpbnNlcnQgaWYgdGhlIG9yZGVyaW5nIG9mIHRoaXMgbm9kZSBzaG91bGQgYmUgbW9kaWZpZWQgb3IgdGhlIHBhcmVudCBub2RlIGlzIG5vdCB0YXJnZXRcblx0XHRcdGlmIChub2RlLmNsYWltX29yZGVyICE9PSB1bmRlZmluZWQgfHwgbm9kZS5wYXJlbnROb2RlICE9PSB0YXJnZXQpIHtcblx0XHRcdFx0dGFyZ2V0Lmluc2VydEJlZm9yZShub2RlLCB0YXJnZXQuYWN0dWFsX2VuZF9jaGlsZCk7XG5cdFx0XHR9XG5cdFx0fSBlbHNlIHtcblx0XHRcdHRhcmdldC5hY3R1YWxfZW5kX2NoaWxkID0gbm9kZS5uZXh0U2libGluZztcblx0XHR9XG5cdH0gZWxzZSBpZiAobm9kZS5wYXJlbnROb2RlICE9PSB0YXJnZXQgfHwgbm9kZS5uZXh0U2libGluZyAhPT0gbnVsbCkge1xuXHRcdHRhcmdldC5hcHBlbmRDaGlsZChub2RlKTtcblx0fVxufVxuXG4vKipcbiAqIEBwYXJhbSB7Tm9kZX0gdGFyZ2V0XG4gKiBAcGFyYW0ge05vZGV9IG5vZGVcbiAqIEBwYXJhbSB7Tm9kZX0gW2FuY2hvcl1cbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gaW5zZXJ0KHRhcmdldCwgbm9kZSwgYW5jaG9yKSB7XG5cdHRhcmdldC5pbnNlcnRCZWZvcmUobm9kZSwgYW5jaG9yIHx8IG51bGwpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7Tm9kZUV4fSB0YXJnZXRcbiAqIEBwYXJhbSB7Tm9kZUV4fSBub2RlXG4gKiBAcGFyYW0ge05vZGVFeH0gW2FuY2hvcl1cbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gaW5zZXJ0X2h5ZHJhdGlvbih0YXJnZXQsIG5vZGUsIGFuY2hvcikge1xuXHRpZiAoaXNfaHlkcmF0aW5nICYmICFhbmNob3IpIHtcblx0XHRhcHBlbmRfaHlkcmF0aW9uKHRhcmdldCwgbm9kZSk7XG5cdH0gZWxzZSBpZiAobm9kZS5wYXJlbnROb2RlICE9PSB0YXJnZXQgfHwgbm9kZS5uZXh0U2libGluZyAhPSBhbmNob3IpIHtcblx0XHR0YXJnZXQuaW5zZXJ0QmVmb3JlKG5vZGUsIGFuY2hvciB8fCBudWxsKTtcblx0fVxufVxuXG4vKipcbiAqIEBwYXJhbSB7Tm9kZX0gbm9kZVxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkZXRhY2gobm9kZSkge1xuXHRpZiAobm9kZS5wYXJlbnROb2RlKSB7XG5cdFx0bm9kZS5wYXJlbnROb2RlLnJlbW92ZUNoaWxkKG5vZGUpO1xuXHR9XG59XG5cbi8qKlxuICogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gZGVzdHJveV9lYWNoKGl0ZXJhdGlvbnMsIGRldGFjaGluZykge1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IGl0ZXJhdGlvbnMubGVuZ3RoOyBpICs9IDEpIHtcblx0XHRpZiAoaXRlcmF0aW9uc1tpXSkgaXRlcmF0aW9uc1tpXS5kKGRldGFjaGluZyk7XG5cdH1cbn1cblxuLyoqXG4gKiBAdGVtcGxhdGUge2tleW9mIEhUTUxFbGVtZW50VGFnTmFtZU1hcH0gS1xuICogQHBhcmFtIHtLfSBuYW1lXG4gKiBAcmV0dXJucyB7SFRNTEVsZW1lbnRUYWdOYW1lTWFwW0tdfVxuICovXG5leHBvcnQgZnVuY3Rpb24gZWxlbWVudChuYW1lKSB7XG5cdHJldHVybiBkb2N1bWVudC5jcmVhdGVFbGVtZW50KG5hbWUpO1xufVxuXG4vKipcbiAqIEB0ZW1wbGF0ZSB7a2V5b2YgSFRNTEVsZW1lbnRUYWdOYW1lTWFwfSBLXG4gKiBAcGFyYW0ge0t9IG5hbWVcbiAqIEBwYXJhbSB7c3RyaW5nfSBpc1xuICogQHJldHVybnMge0hUTUxFbGVtZW50VGFnTmFtZU1hcFtLXX1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGVsZW1lbnRfaXMobmFtZSwgaXMpIHtcblx0cmV0dXJuIGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQobmFtZSwgeyBpcyB9KTtcbn1cblxuLyoqXG4gKiBAdGVtcGxhdGUgVFxuICogQHRlbXBsYXRlIHtrZXlvZiBUfSBLXG4gKiBAcGFyYW0ge1R9IG9ialxuICogQHBhcmFtIHtLW119IGV4Y2x1ZGVcbiAqIEByZXR1cm5zIHtQaWNrPFQsIEV4Y2x1ZGU8a2V5b2YgVCwgSz4+fVxuICovXG5leHBvcnQgZnVuY3Rpb24gb2JqZWN0X3dpdGhvdXRfcHJvcGVydGllcyhvYmosIGV4Y2x1ZGUpIHtcblx0Y29uc3QgdGFyZ2V0ID0gLyoqIEB0eXBlIHtQaWNrPFQsIEV4Y2x1ZGU8a2V5b2YgVCwgSz4+fSAqLyAoe30pO1xuXHRmb3IgKGNvbnN0IGsgaW4gb2JqKSB7XG5cdFx0aWYgKFxuXHRcdFx0aGFzX3Byb3Aob2JqLCBrKSAmJlxuXHRcdFx0Ly8gQHRzLWlnbm9yZVxuXHRcdFx0ZXhjbHVkZS5pbmRleE9mKGspID09PSAtMVxuXHRcdCkge1xuXHRcdFx0Ly8gQHRzLWlnbm9yZVxuXHRcdFx0dGFyZ2V0W2tdID0gb2JqW2tdO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gdGFyZ2V0O1xufVxuXG4vKipcbiAqIEB0ZW1wbGF0ZSB7a2V5b2YgU1ZHRWxlbWVudFRhZ05hbWVNYXB9IEtcbiAqIEBwYXJhbSB7S30gbmFtZVxuICogQHJldHVybnMge1NWR0VsZW1lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzdmdfZWxlbWVudChuYW1lKSB7XG5cdHJldHVybiBkb2N1bWVudC5jcmVhdGVFbGVtZW50TlMoJ2h0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnJywgbmFtZSk7XG59XG5cbi8qKlxuICogQHBhcmFtIHtzdHJpbmd9IGRhdGFcbiAqIEByZXR1cm5zIHtUZXh0fVxuICovXG5leHBvcnQgZnVuY3Rpb24gdGV4dChkYXRhKSB7XG5cdHJldHVybiBkb2N1bWVudC5jcmVhdGVUZXh0Tm9kZShkYXRhKTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7VGV4dH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBzcGFjZSgpIHtcblx0cmV0dXJuIHRleHQoJyAnKTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7VGV4dH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBlbXB0eSgpIHtcblx0cmV0dXJuIHRleHQoJycpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7c3RyaW5nfSBjb250ZW50XG4gKiBAcmV0dXJucyB7Q29tbWVudH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNvbW1lbnQoY29udGVudCkge1xuXHRyZXR1cm4gZG9jdW1lbnQuY3JlYXRlQ29tbWVudChjb250ZW50KTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0V2ZW50VGFyZ2V0fSBub2RlXG4gKiBAcGFyYW0ge3N0cmluZ30gZXZlbnRcbiAqIEBwYXJhbSB7RXZlbnRMaXN0ZW5lck9yRXZlbnRMaXN0ZW5lck9iamVjdH0gaGFuZGxlclxuICogQHBhcmFtIHtib29sZWFuIHwgQWRkRXZlbnRMaXN0ZW5lck9wdGlvbnMgfCBFdmVudExpc3RlbmVyT3B0aW9uc30gW29wdGlvbnNdXG4gKiBAcmV0dXJucyB7KCkgPT4gdm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGxpc3Rlbihub2RlLCBldmVudCwgaGFuZGxlciwgb3B0aW9ucykge1xuXHRub2RlLmFkZEV2ZW50TGlzdGVuZXIoZXZlbnQsIGhhbmRsZXIsIG9wdGlvbnMpO1xuXHRyZXR1cm4gKCkgPT4gbm9kZS5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50LCBoYW5kbGVyLCBvcHRpb25zKTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7KGV2ZW50OiBhbnkpID0+IGFueX0gKi9cbmV4cG9ydCBmdW5jdGlvbiBwcmV2ZW50X2RlZmF1bHQoZm4pIHtcblx0cmV0dXJuIGZ1bmN0aW9uIChldmVudCkge1xuXHRcdGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG5cdFx0Ly8gQHRzLWlnbm9yZVxuXHRcdHJldHVybiBmbi5jYWxsKHRoaXMsIGV2ZW50KTtcblx0fTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7KGV2ZW50OiBhbnkpID0+IGFueX0gKi9cbmV4cG9ydCBmdW5jdGlvbiBzdG9wX3Byb3BhZ2F0aW9uKGZuKSB7XG5cdHJldHVybiBmdW5jdGlvbiAoZXZlbnQpIHtcblx0XHRldmVudC5zdG9wUHJvcGFnYXRpb24oKTtcblx0XHQvLyBAdHMtaWdub3JlXG5cdFx0cmV0dXJuIGZuLmNhbGwodGhpcywgZXZlbnQpO1xuXHR9O1xufVxuXG4vKipcbiAqIEByZXR1cm5zIHsoZXZlbnQ6IGFueSkgPT4gYW55fSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHN0b3BfaW1tZWRpYXRlX3Byb3BhZ2F0aW9uKGZuKSB7XG5cdHJldHVybiBmdW5jdGlvbiAoZXZlbnQpIHtcblx0XHRldmVudC5zdG9wSW1tZWRpYXRlUHJvcGFnYXRpb24oKTtcblx0XHQvLyBAdHMtaWdub3JlXG5cdFx0cmV0dXJuIGZuLmNhbGwodGhpcywgZXZlbnQpO1xuXHR9O1xufVxuXG4vKipcbiAqIEByZXR1cm5zIHsoZXZlbnQ6IGFueSkgPT4gdm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZWxmKGZuKSB7XG5cdHJldHVybiBmdW5jdGlvbiAoZXZlbnQpIHtcblx0XHQvLyBAdHMtaWdub3JlXG5cdFx0aWYgKGV2ZW50LnRhcmdldCA9PT0gdGhpcykgZm4uY2FsbCh0aGlzLCBldmVudCk7XG5cdH07XG59XG5cbi8qKlxuICogQHJldHVybnMgeyhldmVudDogYW55KSA9PiB2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRydXN0ZWQoZm4pIHtcblx0cmV0dXJuIGZ1bmN0aW9uIChldmVudCkge1xuXHRcdC8vIEB0cy1pZ25vcmVcblx0XHRpZiAoZXZlbnQuaXNUcnVzdGVkKSBmbi5jYWxsKHRoaXMsIGV2ZW50KTtcblx0fTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0VsZW1lbnR9IG5vZGVcbiAqIEBwYXJhbSB7c3RyaW5nfSBhdHRyaWJ1dGVcbiAqIEBwYXJhbSB7c3RyaW5nfSBbdmFsdWVdXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGF0dHIobm9kZSwgYXR0cmlidXRlLCB2YWx1ZSkge1xuXHRpZiAodmFsdWUgPT0gbnVsbCkgbm9kZS5yZW1vdmVBdHRyaWJ1dGUoYXR0cmlidXRlKTtcblx0ZWxzZSBpZiAobm9kZS5nZXRBdHRyaWJ1dGUoYXR0cmlidXRlKSAhPT0gdmFsdWUpIG5vZGUuc2V0QXR0cmlidXRlKGF0dHJpYnV0ZSwgdmFsdWUpO1xufVxuLyoqXG4gKiBMaXN0IG9mIGF0dHJpYnV0ZXMgdGhhdCBzaG91bGQgYWx3YXlzIGJlIHNldCB0aHJvdWdoIHRoZSBhdHRyIG1ldGhvZCxcbiAqIGJlY2F1c2UgdXBkYXRpbmcgdGhlbSB0aHJvdWdoIHRoZSBwcm9wZXJ0eSBzZXR0ZXIgZG9lc24ndCB3b3JrIHJlbGlhYmx5LlxuICogSW4gdGhlIGV4YW1wbGUgb2YgYHdpZHRoYC9gaGVpZ2h0YCwgdGhlIHByb2JsZW0gaXMgdGhhdCB0aGUgc2V0dGVyIG9ubHlcbiAqIGFjY2VwdHMgbnVtZXJpYyB2YWx1ZXMsIGJ1dCB0aGUgYXR0cmlidXRlIGNhbiBhbHNvIGJlIHNldCB0byBhIHN0cmluZyBsaWtlIGA1MCVgLlxuICogSWYgdGhpcyBsaXN0IGJlY29tZXMgdG9vIGJpZywgcmV0aGluayB0aGlzIGFwcHJvYWNoLlxuICovXG5jb25zdCBhbHdheXNfc2V0X3Rocm91Z2hfc2V0X2F0dHJpYnV0ZSA9IFsnd2lkdGgnLCAnaGVpZ2h0J107XG5cbi8qKlxuICogQHBhcmFtIHtFbGVtZW50ICYgRWxlbWVudENTU0lubGluZVN0eWxlfSBub2RlXG4gKiBAcGFyYW0ge3sgW3g6IHN0cmluZ106IHN0cmluZyB9fSBhdHRyaWJ1dGVzXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldF9hdHRyaWJ1dGVzKG5vZGUsIGF0dHJpYnV0ZXMpIHtcblx0Ly8gQHRzLWlnbm9yZVxuXHRjb25zdCBkZXNjcmlwdG9ycyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3JzKG5vZGUuX19wcm90b19fKTtcblx0Zm9yIChjb25zdCBrZXkgaW4gYXR0cmlidXRlcykge1xuXHRcdGlmIChhdHRyaWJ1dGVzW2tleV0gPT0gbnVsbCkge1xuXHRcdFx0bm9kZS5yZW1vdmVBdHRyaWJ1dGUoa2V5KTtcblx0XHR9IGVsc2UgaWYgKGtleSA9PT0gJ3N0eWxlJykge1xuXHRcdFx0bm9kZS5zdHlsZS5jc3NUZXh0ID0gYXR0cmlidXRlc1trZXldO1xuXHRcdH0gZWxzZSBpZiAoa2V5ID09PSAnX192YWx1ZScpIHtcblx0XHRcdC8qKiBAdHlwZSB7YW55fSAqLyAobm9kZSkudmFsdWUgPSBub2RlW2tleV0gPSBhdHRyaWJ1dGVzW2tleV07XG5cdFx0fSBlbHNlIGlmIChcblx0XHRcdGRlc2NyaXB0b3JzW2tleV0gJiZcblx0XHRcdGRlc2NyaXB0b3JzW2tleV0uc2V0ICYmXG5cdFx0XHRhbHdheXNfc2V0X3Rocm91Z2hfc2V0X2F0dHJpYnV0ZS5pbmRleE9mKGtleSkgPT09IC0xXG5cdFx0KSB7XG5cdFx0XHRub2RlW2tleV0gPSBhdHRyaWJ1dGVzW2tleV07XG5cdFx0fSBlbHNlIHtcblx0XHRcdGF0dHIobm9kZSwga2V5LCBhdHRyaWJ1dGVzW2tleV0pO1xuXHRcdH1cblx0fVxufVxuXG4vKipcbiAqIEBwYXJhbSB7RWxlbWVudCAmIEVsZW1lbnRDU1NJbmxpbmVTdHlsZX0gbm9kZVxuICogQHBhcmFtIHt7IFt4OiBzdHJpbmddOiBzdHJpbmcgfX0gYXR0cmlidXRlc1xuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRfc3ZnX2F0dHJpYnV0ZXMobm9kZSwgYXR0cmlidXRlcykge1xuXHRmb3IgKGNvbnN0IGtleSBpbiBhdHRyaWJ1dGVzKSB7XG5cdFx0YXR0cihub2RlLCBrZXksIGF0dHJpYnV0ZXNba2V5XSk7XG5cdH1cbn1cblxuLyoqXG4gKiBAcGFyYW0ge1JlY29yZDxzdHJpbmcsIHVua25vd24+fSBkYXRhX21hcFxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRfY3VzdG9tX2VsZW1lbnRfZGF0YV9tYXAobm9kZSwgZGF0YV9tYXApIHtcblx0T2JqZWN0LmtleXMoZGF0YV9tYXApLmZvckVhY2goKGtleSkgPT4ge1xuXHRcdHNldF9jdXN0b21fZWxlbWVudF9kYXRhKG5vZGUsIGtleSwgZGF0YV9tYXBba2V5XSk7XG5cdH0pO1xufVxuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldF9jdXN0b21fZWxlbWVudF9kYXRhKG5vZGUsIHByb3AsIHZhbHVlKSB7XG5cdGNvbnN0IGxvd2VyID0gcHJvcC50b0xvd2VyQ2FzZSgpOyAvLyBmb3IgYmFja3dhcmRzIGNvbXBhdGliaWxpdHkgd2l0aCBleGlzdGluZyBiZWhhdmlvciB3ZSBkbyBsb3dlcmNhc2UgZmlyc3Rcblx0aWYgKGxvd2VyIGluIG5vZGUpIHtcblx0XHRub2RlW2xvd2VyXSA9IHR5cGVvZiBub2RlW2xvd2VyXSA9PT0gJ2Jvb2xlYW4nICYmIHZhbHVlID09PSAnJyA/IHRydWUgOiB2YWx1ZTtcblx0fSBlbHNlIGlmIChwcm9wIGluIG5vZGUpIHtcblx0XHRub2RlW3Byb3BdID0gdHlwZW9mIG5vZGVbcHJvcF0gPT09ICdib29sZWFuJyAmJiB2YWx1ZSA9PT0gJycgPyB0cnVlIDogdmFsdWU7XG5cdH0gZWxzZSB7XG5cdFx0YXR0cihub2RlLCBwcm9wLCB2YWx1ZSk7XG5cdH1cbn1cblxuLyoqXG4gKiBAcGFyYW0ge3N0cmluZ30gdGFnXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRfZHluYW1pY19lbGVtZW50X2RhdGEodGFnKSB7XG5cdHJldHVybiAvLS8udGVzdCh0YWcpID8gc2V0X2N1c3RvbV9lbGVtZW50X2RhdGFfbWFwIDogc2V0X2F0dHJpYnV0ZXM7XG59XG5cbi8qKlxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB4bGlua19hdHRyKG5vZGUsIGF0dHJpYnV0ZSwgdmFsdWUpIHtcblx0bm9kZS5zZXRBdHRyaWJ1dGVOUygnaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluaycsIGF0dHJpYnV0ZSwgdmFsdWUpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7SFRNTEVsZW1lbnR9IG5vZGVcbiAqIEByZXR1cm5zIHtzdHJpbmd9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRfc3ZlbHRlX2RhdGFzZXQobm9kZSkge1xuXHRyZXR1cm4gbm9kZS5kYXRhc2V0LnN2ZWx0ZUg7XG59XG5cbi8qKlxuICogQHJldHVybnMge3Vua25vd25bXX0gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRfYmluZGluZ19ncm91cF92YWx1ZShncm91cCwgX192YWx1ZSwgY2hlY2tlZCkge1xuXHRjb25zdCB2YWx1ZSA9IG5ldyBTZXQoKTtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBncm91cC5sZW5ndGg7IGkgKz0gMSkge1xuXHRcdGlmIChncm91cFtpXS5jaGVja2VkKSB2YWx1ZS5hZGQoZ3JvdXBbaV0uX192YWx1ZSk7XG5cdH1cblx0aWYgKCFjaGVja2VkKSB7XG5cdFx0dmFsdWUuZGVsZXRlKF9fdmFsdWUpO1xuXHR9XG5cdHJldHVybiBBcnJheS5mcm9tKHZhbHVlKTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0hUTUxJbnB1dEVsZW1lbnRbXX0gZ3JvdXBcbiAqIEByZXR1cm5zIHt7IHAoLi4uaW5wdXRzOiBIVE1MSW5wdXRFbGVtZW50W10pOiB2b2lkOyByKCk6IHZvaWQ7IH19XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBpbml0X2JpbmRpbmdfZ3JvdXAoZ3JvdXApIHtcblx0LyoqXG5cdCAqIEB0eXBlIHtIVE1MSW5wdXRFbGVtZW50W119ICovXG5cdGxldCBfaW5wdXRzO1xuXHRyZXR1cm4ge1xuXHRcdC8qIHB1c2ggKi8gcCguLi5pbnB1dHMpIHtcblx0XHRcdF9pbnB1dHMgPSBpbnB1dHM7XG5cdFx0XHRfaW5wdXRzLmZvckVhY2goKGlucHV0KSA9PiBncm91cC5wdXNoKGlucHV0KSk7XG5cdFx0fSxcblx0XHQvKiByZW1vdmUgKi8gcigpIHtcblx0XHRcdF9pbnB1dHMuZm9yRWFjaCgoaW5wdXQpID0+IGdyb3VwLnNwbGljZShncm91cC5pbmRleE9mKGlucHV0KSwgMSkpO1xuXHRcdH1cblx0fTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge251bWJlcltdfSBpbmRleGVzXG4gKiBAcmV0dXJucyB7eyB1KG5ld19pbmRleGVzOiBudW1iZXJbXSk6IHZvaWQ7IHAoLi4uaW5wdXRzOiBIVE1MSW5wdXRFbGVtZW50W10pOiB2b2lkOyByOiAoKSA9PiB2b2lkOyB9fVxuICovXG5leHBvcnQgZnVuY3Rpb24gaW5pdF9iaW5kaW5nX2dyb3VwX2R5bmFtaWMoZ3JvdXAsIGluZGV4ZXMpIHtcblx0LyoqXG5cdCAqIEB0eXBlIHtIVE1MSW5wdXRFbGVtZW50W119ICovXG5cdGxldCBfZ3JvdXAgPSBnZXRfYmluZGluZ19ncm91cChncm91cCk7XG5cblx0LyoqXG5cdCAqIEB0eXBlIHtIVE1MSW5wdXRFbGVtZW50W119ICovXG5cdGxldCBfaW5wdXRzO1xuXG5cdGZ1bmN0aW9uIGdldF9iaW5kaW5nX2dyb3VwKGdyb3VwKSB7XG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCBpbmRleGVzLmxlbmd0aDsgaSsrKSB7XG5cdFx0XHRncm91cCA9IGdyb3VwW2luZGV4ZXNbaV1dID0gZ3JvdXBbaW5kZXhlc1tpXV0gfHwgW107XG5cdFx0fVxuXHRcdHJldHVybiBncm91cDtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcmV0dXJucyB7dm9pZH0gKi9cblx0ZnVuY3Rpb24gcHVzaCgpIHtcblx0XHRfaW5wdXRzLmZvckVhY2goKGlucHV0KSA9PiBfZ3JvdXAucHVzaChpbnB1dCkpO1xuXHR9XG5cblx0LyoqXG5cdCAqIEByZXR1cm5zIHt2b2lkfSAqL1xuXHRmdW5jdGlvbiByZW1vdmUoKSB7XG5cdFx0X2lucHV0cy5mb3JFYWNoKChpbnB1dCkgPT4gX2dyb3VwLnNwbGljZShfZ3JvdXAuaW5kZXhPZihpbnB1dCksIDEpKTtcblx0fVxuXHRyZXR1cm4ge1xuXHRcdC8qIHVwZGF0ZSAqLyB1KG5ld19pbmRleGVzKSB7XG5cdFx0XHRpbmRleGVzID0gbmV3X2luZGV4ZXM7XG5cdFx0XHRjb25zdCBuZXdfZ3JvdXAgPSBnZXRfYmluZGluZ19ncm91cChncm91cCk7XG5cdFx0XHRpZiAobmV3X2dyb3VwICE9PSBfZ3JvdXApIHtcblx0XHRcdFx0cmVtb3ZlKCk7XG5cdFx0XHRcdF9ncm91cCA9IG5ld19ncm91cDtcblx0XHRcdFx0cHVzaCgpO1xuXHRcdFx0fVxuXHRcdH0sXG5cdFx0LyogcHVzaCAqLyBwKC4uLmlucHV0cykge1xuXHRcdFx0X2lucHV0cyA9IGlucHV0cztcblx0XHRcdHB1c2goKTtcblx0XHR9LFxuXHRcdC8qIHJlbW92ZSAqLyByOiByZW1vdmVcblx0fTtcbn1cblxuLyoqIEByZXR1cm5zIHtudW1iZXJ9ICovXG5leHBvcnQgZnVuY3Rpb24gdG9fbnVtYmVyKHZhbHVlKSB7XG5cdHJldHVybiB2YWx1ZSA9PT0gJycgPyBudWxsIDogK3ZhbHVlO1xufVxuXG4vKiogQHJldHVybnMge2FueVtdfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRpbWVfcmFuZ2VzX3RvX2FycmF5KHJhbmdlcykge1xuXHRjb25zdCBhcnJheSA9IFtdO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IHJhbmdlcy5sZW5ndGg7IGkgKz0gMSkge1xuXHRcdGFycmF5LnB1c2goeyBzdGFydDogcmFuZ2VzLnN0YXJ0KGkpLCBlbmQ6IHJhbmdlcy5lbmQoaSkgfSk7XG5cdH1cblx0cmV0dXJuIGFycmF5O1xufVxuXG4vKipcbiAqIEBwYXJhbSB7RWxlbWVudH0gZWxlbWVudFxuICogQHJldHVybnMge0NoaWxkTm9kZVtdfVxuICovXG5leHBvcnQgZnVuY3Rpb24gY2hpbGRyZW4oZWxlbWVudCkge1xuXHRyZXR1cm4gQXJyYXkuZnJvbShlbGVtZW50LmNoaWxkTm9kZXMpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7Q2hpbGROb2RlQXJyYXl9IG5vZGVzXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZnVuY3Rpb24gaW5pdF9jbGFpbV9pbmZvKG5vZGVzKSB7XG5cdGlmIChub2Rlcy5jbGFpbV9pbmZvID09PSB1bmRlZmluZWQpIHtcblx0XHRub2Rlcy5jbGFpbV9pbmZvID0geyBsYXN0X2luZGV4OiAwLCB0b3RhbF9jbGFpbWVkOiAwIH07XG5cdH1cbn1cblxuLyoqXG4gKiBAdGVtcGxhdGUge0NoaWxkTm9kZUV4fSBSXG4gKiBAcGFyYW0ge0NoaWxkTm9kZUFycmF5fSBub2Rlc1xuICogQHBhcmFtIHsobm9kZTogQ2hpbGROb2RlRXgpID0+IG5vZGUgaXMgUn0gcHJlZGljYXRlXG4gKiBAcGFyYW0geyhub2RlOiBDaGlsZE5vZGVFeCkgPT4gQ2hpbGROb2RlRXggfCB1bmRlZmluZWR9IHByb2Nlc3Nfbm9kZVxuICogQHBhcmFtIHsoKSA9PiBSfSBjcmVhdGVfbm9kZVxuICogQHBhcmFtIHtib29sZWFufSBkb250X3VwZGF0ZV9sYXN0X2luZGV4XG4gKiBAcmV0dXJucyB7Un1cbiAqL1xuZnVuY3Rpb24gY2xhaW1fbm9kZShub2RlcywgcHJlZGljYXRlLCBwcm9jZXNzX25vZGUsIGNyZWF0ZV9ub2RlLCBkb250X3VwZGF0ZV9sYXN0X2luZGV4ID0gZmFsc2UpIHtcblx0Ly8gVHJ5IHRvIGZpbmQgbm9kZXMgaW4gYW4gb3JkZXIgc3VjaCB0aGF0IHdlIGxlbmd0aGVuIHRoZSBsb25nZXN0IGluY3JlYXNpbmcgc3Vic2VxdWVuY2Vcblx0aW5pdF9jbGFpbV9pbmZvKG5vZGVzKTtcblx0Y29uc3QgcmVzdWx0X25vZGUgPSAoKCkgPT4ge1xuXHRcdC8vIFdlIGZpcnN0IHRyeSB0byBmaW5kIGFuIGVsZW1lbnQgYWZ0ZXIgdGhlIHByZXZpb3VzIG9uZVxuXHRcdGZvciAobGV0IGkgPSBub2Rlcy5jbGFpbV9pbmZvLmxhc3RfaW5kZXg7IGkgPCBub2Rlcy5sZW5ndGg7IGkrKykge1xuXHRcdFx0Y29uc3Qgbm9kZSA9IG5vZGVzW2ldO1xuXHRcdFx0aWYgKHByZWRpY2F0ZShub2RlKSkge1xuXHRcdFx0XHRjb25zdCByZXBsYWNlbWVudCA9IHByb2Nlc3Nfbm9kZShub2RlKTtcblx0XHRcdFx0aWYgKHJlcGxhY2VtZW50ID09PSB1bmRlZmluZWQpIHtcblx0XHRcdFx0XHRub2Rlcy5zcGxpY2UoaSwgMSk7XG5cdFx0XHRcdH0gZWxzZSB7XG5cdFx0XHRcdFx0bm9kZXNbaV0gPSByZXBsYWNlbWVudDtcblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAoIWRvbnRfdXBkYXRlX2xhc3RfaW5kZXgpIHtcblx0XHRcdFx0XHRub2Rlcy5jbGFpbV9pbmZvLmxhc3RfaW5kZXggPSBpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiBub2RlO1xuXHRcdFx0fVxuXHRcdH1cblx0XHQvLyBPdGhlcndpc2UsIHdlIHRyeSB0byBmaW5kIG9uZSBiZWZvcmVcblx0XHQvLyBXZSBpdGVyYXRlIGluIHJldmVyc2Ugc28gdGhhdCB3ZSBkb24ndCBnbyB0b28gZmFyIGJhY2tcblx0XHRmb3IgKGxldCBpID0gbm9kZXMuY2xhaW1faW5mby5sYXN0X2luZGV4IC0gMTsgaSA+PSAwOyBpLS0pIHtcblx0XHRcdGNvbnN0IG5vZGUgPSBub2Rlc1tpXTtcblx0XHRcdGlmIChwcmVkaWNhdGUobm9kZSkpIHtcblx0XHRcdFx0Y29uc3QgcmVwbGFjZW1lbnQgPSBwcm9jZXNzX25vZGUobm9kZSk7XG5cdFx0XHRcdGlmIChyZXBsYWNlbWVudCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdFx0bm9kZXMuc3BsaWNlKGksIDEpO1xuXHRcdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRcdG5vZGVzW2ldID0gcmVwbGFjZW1lbnQ7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKCFkb250X3VwZGF0ZV9sYXN0X2luZGV4KSB7XG5cdFx0XHRcdFx0bm9kZXMuY2xhaW1faW5mby5sYXN0X2luZGV4ID0gaTtcblx0XHRcdFx0fSBlbHNlIGlmIChyZXBsYWNlbWVudCA9PT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdFx0Ly8gU2luY2Ugd2Ugc3BsaWNlZCBiZWZvcmUgdGhlIGxhc3RfaW5kZXgsIHdlIGRlY3JlYXNlIGl0XG5cdFx0XHRcdFx0bm9kZXMuY2xhaW1faW5mby5sYXN0X2luZGV4LS07XG5cdFx0XHRcdH1cblx0XHRcdFx0cmV0dXJuIG5vZGU7XG5cdFx0XHR9XG5cdFx0fVxuXHRcdC8vIElmIHdlIGNhbid0IGZpbmQgYW55IG1hdGNoaW5nIG5vZGUsIHdlIGNyZWF0ZSBhIG5ldyBvbmVcblx0XHRyZXR1cm4gY3JlYXRlX25vZGUoKTtcblx0fSkoKTtcblx0cmVzdWx0X25vZGUuY2xhaW1fb3JkZXIgPSBub2Rlcy5jbGFpbV9pbmZvLnRvdGFsX2NsYWltZWQ7XG5cdG5vZGVzLmNsYWltX2luZm8udG90YWxfY2xhaW1lZCArPSAxO1xuXHRyZXR1cm4gcmVzdWx0X25vZGU7XG59XG5cbi8qKlxuICogQHBhcmFtIHtDaGlsZE5vZGVBcnJheX0gbm9kZXNcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcGFyYW0ge3sgW2tleTogc3RyaW5nXTogYm9vbGVhbiB9fSBhdHRyaWJ1dGVzXG4gKiBAcGFyYW0geyhuYW1lOiBzdHJpbmcpID0+IEVsZW1lbnQgfCBTVkdFbGVtZW50fSBjcmVhdGVfZWxlbWVudFxuICogQHJldHVybnMge0VsZW1lbnQgfCBTVkdFbGVtZW50fVxuICovXG5mdW5jdGlvbiBjbGFpbV9lbGVtZW50X2Jhc2Uobm9kZXMsIG5hbWUsIGF0dHJpYnV0ZXMsIGNyZWF0ZV9lbGVtZW50KSB7XG5cdHJldHVybiBjbGFpbV9ub2RlKFxuXHRcdG5vZGVzLFxuXHRcdC8qKiBAcmV0dXJucyB7bm9kZSBpcyBFbGVtZW50IHwgU1ZHRWxlbWVudH0gKi9cblx0XHQobm9kZSkgPT4gbm9kZS5ub2RlTmFtZSA9PT0gbmFtZSxcblx0XHQvKiogQHBhcmFtIHtFbGVtZW50fSBub2RlICovXG5cdFx0KG5vZGUpID0+IHtcblx0XHRcdGNvbnN0IHJlbW92ZSA9IFtdO1xuXHRcdFx0Zm9yIChsZXQgaiA9IDA7IGogPCBub2RlLmF0dHJpYnV0ZXMubGVuZ3RoOyBqKyspIHtcblx0XHRcdFx0Y29uc3QgYXR0cmlidXRlID0gbm9kZS5hdHRyaWJ1dGVzW2pdO1xuXHRcdFx0XHRpZiAoIWF0dHJpYnV0ZXNbYXR0cmlidXRlLm5hbWVdKSB7XG5cdFx0XHRcdFx0cmVtb3ZlLnB1c2goYXR0cmlidXRlLm5hbWUpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZW1vdmUuZm9yRWFjaCgodikgPT4gbm9kZS5yZW1vdmVBdHRyaWJ1dGUodikpO1xuXHRcdFx0cmV0dXJuIHVuZGVmaW5lZDtcblx0XHR9LFxuXHRcdCgpID0+IGNyZWF0ZV9lbGVtZW50KG5hbWUpXG5cdCk7XG59XG5cbi8qKlxuICogQHBhcmFtIHtDaGlsZE5vZGVBcnJheX0gbm9kZXNcbiAqIEBwYXJhbSB7c3RyaW5nfSBuYW1lXG4gKiBAcGFyYW0ge3sgW2tleTogc3RyaW5nXTogYm9vbGVhbiB9fSBhdHRyaWJ1dGVzXG4gKiBAcmV0dXJucyB7RWxlbWVudCB8IFNWR0VsZW1lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjbGFpbV9lbGVtZW50KG5vZGVzLCBuYW1lLCBhdHRyaWJ1dGVzKSB7XG5cdHJldHVybiBjbGFpbV9lbGVtZW50X2Jhc2Uobm9kZXMsIG5hbWUsIGF0dHJpYnV0ZXMsIGVsZW1lbnQpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7Q2hpbGROb2RlQXJyYXl9IG5vZGVzXG4gKiBAcGFyYW0ge3N0cmluZ30gbmFtZVxuICogQHBhcmFtIHt7IFtrZXk6IHN0cmluZ106IGJvb2xlYW4gfX0gYXR0cmlidXRlc1xuICogQHJldHVybnMge0VsZW1lbnQgfCBTVkdFbGVtZW50fVxuICovXG5leHBvcnQgZnVuY3Rpb24gY2xhaW1fc3ZnX2VsZW1lbnQobm9kZXMsIG5hbWUsIGF0dHJpYnV0ZXMpIHtcblx0cmV0dXJuIGNsYWltX2VsZW1lbnRfYmFzZShub2RlcywgbmFtZSwgYXR0cmlidXRlcywgc3ZnX2VsZW1lbnQpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7Q2hpbGROb2RlQXJyYXl9IG5vZGVzXG4gKiBAcmV0dXJucyB7VGV4dH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNsYWltX3RleHQobm9kZXMsIGRhdGEpIHtcblx0cmV0dXJuIGNsYWltX25vZGUoXG5cdFx0bm9kZXMsXG5cdFx0LyoqIEByZXR1cm5zIHtub2RlIGlzIFRleHR9ICovXG5cdFx0KG5vZGUpID0+IG5vZGUubm9kZVR5cGUgPT09IDMsXG5cdFx0LyoqIEBwYXJhbSB7VGV4dH0gbm9kZSAqL1xuXHRcdChub2RlKSA9PiB7XG5cdFx0XHRjb25zdCBkYXRhX3N0ciA9ICcnICsgZGF0YTtcblx0XHRcdGlmIChub2RlLmRhdGEuc3RhcnRzV2l0aChkYXRhX3N0cikpIHtcblx0XHRcdFx0aWYgKG5vZGUuZGF0YS5sZW5ndGggIT09IGRhdGFfc3RyLmxlbmd0aCkge1xuXHRcdFx0XHRcdHJldHVybiBub2RlLnNwbGl0VGV4dChkYXRhX3N0ci5sZW5ndGgpO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRub2RlLmRhdGEgPSBkYXRhX3N0cjtcblx0XHRcdH1cblx0XHR9LFxuXHRcdCgpID0+IHRleHQoZGF0YSksXG5cdFx0dHJ1ZSAvLyBUZXh0IG5vZGVzIHNob3VsZCBub3QgdXBkYXRlIGxhc3QgaW5kZXggc2luY2UgaXQgaXMgbGlrZWx5IG5vdCB3b3J0aCBpdCB0byBlbGltaW5hdGUgYW4gaW5jcmVhc2luZyBzdWJzZXF1ZW5jZSBvZiBhY3R1YWwgZWxlbWVudHNcblx0KTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7VGV4dH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBjbGFpbV9zcGFjZShub2Rlcykge1xuXHRyZXR1cm4gY2xhaW1fdGV4dChub2RlcywgJyAnKTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0NoaWxkTm9kZUFycmF5fSBub2Rlc1xuICogQHJldHVybnMge0NvbW1lbnR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjbGFpbV9jb21tZW50KG5vZGVzLCBkYXRhKSB7XG5cdHJldHVybiBjbGFpbV9ub2RlKFxuXHRcdG5vZGVzLFxuXHRcdC8qKiBAcmV0dXJucyB7bm9kZSBpcyBDb21tZW50fSAqL1xuXHRcdChub2RlKSA9PiBub2RlLm5vZGVUeXBlID09PSA4LFxuXHRcdC8qKiBAcGFyYW0ge0NvbW1lbnR9IG5vZGUgKi9cblx0XHQobm9kZSkgPT4ge1xuXHRcdFx0bm9kZS5kYXRhID0gJycgKyBkYXRhO1xuXHRcdFx0cmV0dXJuIHVuZGVmaW5lZDtcblx0XHR9LFxuXHRcdCgpID0+IGNvbW1lbnQoZGF0YSksXG5cdFx0dHJ1ZVxuXHQpO1xufVxuXG5mdW5jdGlvbiBnZXRfY29tbWVudF9pZHgobm9kZXMsIHRleHQsIHN0YXJ0KSB7XG5cdGZvciAobGV0IGkgPSBzdGFydDsgaSA8IG5vZGVzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0Y29uc3Qgbm9kZSA9IG5vZGVzW2ldO1xuXHRcdGlmIChub2RlLm5vZGVUeXBlID09PSA4IC8qIGNvbW1lbnQgbm9kZSAqLyAmJiBub2RlLnRleHRDb250ZW50LnRyaW0oKSA9PT0gdGV4dCkge1xuXHRcdFx0cmV0dXJuIGk7XG5cdFx0fVxuXHR9XG5cdHJldHVybiAtMTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge2Jvb2xlYW59IGlzX3N2Z1xuICogQHJldHVybnMge0h0bWxUYWdIeWRyYXRpb259XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjbGFpbV9odG1sX3RhZyhub2RlcywgaXNfc3ZnKSB7XG5cdC8vIGZpbmQgaHRtbCBvcGVuaW5nIHRhZ1xuXHRjb25zdCBzdGFydF9pbmRleCA9IGdldF9jb21tZW50X2lkeChub2RlcywgJ0hUTUxfVEFHX1NUQVJUJywgMCk7XG5cdGNvbnN0IGVuZF9pbmRleCA9IGdldF9jb21tZW50X2lkeChub2RlcywgJ0hUTUxfVEFHX0VORCcsIHN0YXJ0X2luZGV4ICsgMSk7XG5cdGlmIChzdGFydF9pbmRleCA9PT0gLTEgfHwgZW5kX2luZGV4ID09PSAtMSkge1xuXHRcdHJldHVybiBuZXcgSHRtbFRhZ0h5ZHJhdGlvbihpc19zdmcpO1xuXHR9XG5cblx0aW5pdF9jbGFpbV9pbmZvKG5vZGVzKTtcblx0Y29uc3QgaHRtbF90YWdfbm9kZXMgPSBub2Rlcy5zcGxpY2Uoc3RhcnRfaW5kZXgsIGVuZF9pbmRleCAtIHN0YXJ0X2luZGV4ICsgMSk7XG5cdGRldGFjaChodG1sX3RhZ19ub2Rlc1swXSk7XG5cdGRldGFjaChodG1sX3RhZ19ub2Rlc1todG1sX3RhZ19ub2Rlcy5sZW5ndGggLSAxXSk7XG5cdGNvbnN0IGNsYWltZWRfbm9kZXMgPSBodG1sX3RhZ19ub2Rlcy5zbGljZSgxLCBodG1sX3RhZ19ub2Rlcy5sZW5ndGggLSAxKTtcblx0aWYgKGNsYWltZWRfbm9kZXMubGVuZ3RoID09PSAwKSB7XG5cdFx0cmV0dXJuIG5ldyBIdG1sVGFnSHlkcmF0aW9uKGlzX3N2Zyk7XG5cdH1cblx0Zm9yIChjb25zdCBuIG9mIGNsYWltZWRfbm9kZXMpIHtcblx0XHRuLmNsYWltX29yZGVyID0gbm9kZXMuY2xhaW1faW5mby50b3RhbF9jbGFpbWVkO1xuXHRcdG5vZGVzLmNsYWltX2luZm8udG90YWxfY2xhaW1lZCArPSAxO1xuXHR9XG5cdHJldHVybiBuZXcgSHRtbFRhZ0h5ZHJhdGlvbihpc19zdmcsIGNsYWltZWRfbm9kZXMpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7VGV4dH0gdGV4dFxuICogQHBhcmFtIHt1bmtub3dufSBkYXRhXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldF9kYXRhKHRleHQsIGRhdGEpIHtcblx0ZGF0YSA9ICcnICsgZGF0YTtcblx0aWYgKHRleHQuZGF0YSA9PT0gZGF0YSkgcmV0dXJuO1xuXHR0ZXh0LmRhdGEgPSAvKiogQHR5cGUge3N0cmluZ30gKi8gKGRhdGEpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7VGV4dH0gdGV4dFxuICogQHBhcmFtIHt1bmtub3dufSBkYXRhXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldF9kYXRhX2NvbnRlbnRlZGl0YWJsZSh0ZXh0LCBkYXRhKSB7XG5cdGRhdGEgPSAnJyArIGRhdGE7XG5cdGlmICh0ZXh0Lndob2xlVGV4dCA9PT0gZGF0YSkgcmV0dXJuO1xuXHR0ZXh0LmRhdGEgPSAvKiogQHR5cGUge3N0cmluZ30gKi8gKGRhdGEpO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7VGV4dH0gdGV4dFxuICogQHBhcmFtIHt1bmtub3dufSBkYXRhXG4gKiBAcGFyYW0ge3N0cmluZ30gYXR0cl92YWx1ZVxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRfZGF0YV9tYXliZV9jb250ZW50ZWRpdGFibGUodGV4dCwgZGF0YSwgYXR0cl92YWx1ZSkge1xuXHRpZiAofmNvbnRlbnRlZGl0YWJsZV90cnV0aHlfdmFsdWVzLmluZGV4T2YoYXR0cl92YWx1ZSkpIHtcblx0XHRzZXRfZGF0YV9jb250ZW50ZWRpdGFibGUodGV4dCwgZGF0YSk7XG5cdH0gZWxzZSB7XG5cdFx0c2V0X2RhdGEodGV4dCwgZGF0YSk7XG5cdH1cbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRfaW5wdXRfdmFsdWUoaW5wdXQsIHZhbHVlKSB7XG5cdGlucHV0LnZhbHVlID0gdmFsdWUgPT0gbnVsbCA/ICcnIDogdmFsdWU7XG59XG5cbi8qKlxuICogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gc2V0X2lucHV0X3R5cGUoaW5wdXQsIHR5cGUpIHtcblx0dHJ5IHtcblx0XHRpbnB1dC50eXBlID0gdHlwZTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIGRvIG5vdGhpbmdcblx0fVxufVxuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldF9zdHlsZShub2RlLCBrZXksIHZhbHVlLCBpbXBvcnRhbnQpIHtcblx0aWYgKHZhbHVlID09IG51bGwpIHtcblx0XHRub2RlLnN0eWxlLnJlbW92ZVByb3BlcnR5KGtleSk7XG5cdH0gZWxzZSB7XG5cdFx0bm9kZS5zdHlsZS5zZXRQcm9wZXJ0eShrZXksIHZhbHVlLCBpbXBvcnRhbnQgPyAnaW1wb3J0YW50JyA6ICcnKTtcblx0fVxufVxuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNlbGVjdF9vcHRpb24oc2VsZWN0LCB2YWx1ZSwgbW91bnRpbmcpIHtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzZWxlY3Qub3B0aW9ucy5sZW5ndGg7IGkgKz0gMSkge1xuXHRcdGNvbnN0IG9wdGlvbiA9IHNlbGVjdC5vcHRpb25zW2ldO1xuXHRcdGlmIChvcHRpb24uX192YWx1ZSA9PT0gdmFsdWUpIHtcblx0XHRcdG9wdGlvbi5zZWxlY3RlZCA9IHRydWU7XG5cdFx0XHRyZXR1cm47XG5cdFx0fVxuXHR9XG5cdGlmICghbW91bnRpbmcgfHwgdmFsdWUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHNlbGVjdC5zZWxlY3RlZEluZGV4ID0gLTE7IC8vIG5vIG9wdGlvbiBzaG91bGQgYmUgc2VsZWN0ZWRcblx0fVxufVxuXG4vKipcbiAqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNlbGVjdF9vcHRpb25zKHNlbGVjdCwgdmFsdWUpIHtcblx0Zm9yIChsZXQgaSA9IDA7IGkgPCBzZWxlY3Qub3B0aW9ucy5sZW5ndGg7IGkgKz0gMSkge1xuXHRcdGNvbnN0IG9wdGlvbiA9IHNlbGVjdC5vcHRpb25zW2ldO1xuXHRcdG9wdGlvbi5zZWxlY3RlZCA9IH52YWx1ZS5pbmRleE9mKG9wdGlvbi5fX3ZhbHVlKTtcblx0fVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VsZWN0X3ZhbHVlKHNlbGVjdCkge1xuXHRjb25zdCBzZWxlY3RlZF9vcHRpb24gPSBzZWxlY3QucXVlcnlTZWxlY3RvcignOmNoZWNrZWQnKTtcblx0cmV0dXJuIHNlbGVjdGVkX29wdGlvbiAmJiBzZWxlY3RlZF9vcHRpb24uX192YWx1ZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlbGVjdF9tdWx0aXBsZV92YWx1ZShzZWxlY3QpIHtcblx0cmV0dXJuIFtdLm1hcC5jYWxsKHNlbGVjdC5xdWVyeVNlbGVjdG9yQWxsKCc6Y2hlY2tlZCcpLCAob3B0aW9uKSA9PiBvcHRpb24uX192YWx1ZSk7XG59XG4vLyB1bmZvcnR1bmF0ZWx5IHRoaXMgY2FuJ3QgYmUgYSBjb25zdGFudCBhcyB0aGF0IHdvdWxkbid0IGJlIHRyZWUtc2hha2VhYmxlXG4vLyBzbyB3ZSBjYWNoZSB0aGUgcmVzdWx0IGluc3RlYWRcblxuLyoqXG4gKiBAdHlwZSB7Ym9vbGVhbn0gKi9cbmxldCBjcm9zc29yaWdpbjtcblxuLyoqXG4gKiBAcmV0dXJucyB7Ym9vbGVhbn0gKi9cbmV4cG9ydCBmdW5jdGlvbiBpc19jcm9zc29yaWdpbigpIHtcblx0aWYgKGNyb3Nzb3JpZ2luID09PSB1bmRlZmluZWQpIHtcblx0XHRjcm9zc29yaWdpbiA9IGZhbHNlO1xuXHRcdHRyeSB7XG5cdFx0XHRpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiYgd2luZG93LnBhcmVudCkge1xuXHRcdFx0XHR2b2lkIHdpbmRvdy5wYXJlbnQuZG9jdW1lbnQ7XG5cdFx0XHR9XG5cdFx0fSBjYXRjaCAoZXJyb3IpIHtcblx0XHRcdGNyb3Nzb3JpZ2luID0gdHJ1ZTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIGNyb3Nzb3JpZ2luO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7SFRNTEVsZW1lbnR9IG5vZGVcbiAqIEBwYXJhbSB7KCkgPT4gdm9pZH0gZm5cbiAqIEByZXR1cm5zIHsoKSA9PiB2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gYWRkX2lmcmFtZV9yZXNpemVfbGlzdGVuZXIobm9kZSwgZm4pIHtcblx0Y29uc3QgY29tcHV0ZWRfc3R5bGUgPSBnZXRDb21wdXRlZFN0eWxlKG5vZGUpO1xuXHRpZiAoY29tcHV0ZWRfc3R5bGUucG9zaXRpb24gPT09ICdzdGF0aWMnKSB7XG5cdFx0bm9kZS5zdHlsZS5wb3NpdGlvbiA9ICdyZWxhdGl2ZSc7XG5cdH1cblx0Y29uc3QgaWZyYW1lID0gZWxlbWVudCgnaWZyYW1lJyk7XG5cdGlmcmFtZS5zZXRBdHRyaWJ1dGUoXG5cdFx0J3N0eWxlJyxcblx0XHQnZGlzcGxheTogYmxvY2s7IHBvc2l0aW9uOiBhYnNvbHV0ZTsgdG9wOiAwOyBsZWZ0OiAwOyB3aWR0aDogMTAwJTsgaGVpZ2h0OiAxMDAlOyAnICtcblx0XHRcdCdvdmVyZmxvdzogaGlkZGVuOyBib3JkZXI6IDA7IG9wYWNpdHk6IDA7IHBvaW50ZXItZXZlbnRzOiBub25lOyB6LWluZGV4OiAtMTsnXG5cdCk7XG5cdGlmcmFtZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtaGlkZGVuJywgJ3RydWUnKTtcblx0aWZyYW1lLnRhYkluZGV4ID0gLTE7XG5cdGNvbnN0IGNyb3Nzb3JpZ2luID0gaXNfY3Jvc3NvcmlnaW4oKTtcblxuXHQvKipcblx0ICogQHR5cGUgeygpID0+IHZvaWR9XG5cdCAqL1xuXHRsZXQgdW5zdWJzY3JpYmU7XG5cdGlmIChjcm9zc29yaWdpbikge1xuXHRcdGlmcmFtZS5zcmMgPSBcImRhdGE6dGV4dC9odG1sLDxzY3JpcHQ+b25yZXNpemU9ZnVuY3Rpb24oKXtwYXJlbnQucG9zdE1lc3NhZ2UoMCwnKicpfTwvc2NyaXB0PlwiO1xuXHRcdHVuc3Vic2NyaWJlID0gbGlzdGVuKFxuXHRcdFx0d2luZG93LFxuXHRcdFx0J21lc3NhZ2UnLFxuXHRcdFx0LyoqIEBwYXJhbSB7TWVzc2FnZUV2ZW50fSBldmVudCAqLyAoZXZlbnQpID0+IHtcblx0XHRcdFx0aWYgKGV2ZW50LnNvdXJjZSA9PT0gaWZyYW1lLmNvbnRlbnRXaW5kb3cpIGZuKCk7XG5cdFx0XHR9XG5cdFx0KTtcblx0fSBlbHNlIHtcblx0XHRpZnJhbWUuc3JjID0gJ2Fib3V0OmJsYW5rJztcblx0XHRpZnJhbWUub25sb2FkID0gKCkgPT4ge1xuXHRcdFx0dW5zdWJzY3JpYmUgPSBsaXN0ZW4oaWZyYW1lLmNvbnRlbnRXaW5kb3csICdyZXNpemUnLCBmbik7XG5cdFx0XHQvLyBtYWtlIHN1cmUgYW4gaW5pdGlhbCByZXNpemUgZXZlbnQgaXMgZmlyZWQgX2FmdGVyXyB0aGUgaWZyYW1lIGlzIGxvYWRlZCAod2hpY2ggaXMgYXN5bmNocm9ub3VzKVxuXHRcdFx0Ly8gc2VlIGh0dHBzOi8vZ2l0aHViLmNvbS9zdmVsdGVqcy9zdmVsdGUvaXNzdWVzLzQyMzNcblx0XHRcdGZuKCk7XG5cdFx0fTtcblx0fVxuXHRhcHBlbmQobm9kZSwgaWZyYW1lKTtcblx0cmV0dXJuICgpID0+IHtcblx0XHRpZiAoY3Jvc3NvcmlnaW4pIHtcblx0XHRcdHVuc3Vic2NyaWJlKCk7XG5cdFx0fSBlbHNlIGlmICh1bnN1YnNjcmliZSAmJiBpZnJhbWUuY29udGVudFdpbmRvdykge1xuXHRcdFx0dW5zdWJzY3JpYmUoKTtcblx0XHR9XG5cdFx0ZGV0YWNoKGlmcmFtZSk7XG5cdH07XG59XG5leHBvcnQgY29uc3QgcmVzaXplX29ic2VydmVyX2NvbnRlbnRfYm94ID0gLyogQF9fUFVSRV9fICovIG5ldyBSZXNpemVPYnNlcnZlclNpbmdsZXRvbih7XG5cdGJveDogJ2NvbnRlbnQtYm94J1xufSk7XG5leHBvcnQgY29uc3QgcmVzaXplX29ic2VydmVyX2JvcmRlcl9ib3ggPSAvKiBAX19QVVJFX18gKi8gbmV3IFJlc2l6ZU9ic2VydmVyU2luZ2xldG9uKHtcblx0Ym94OiAnYm9yZGVyLWJveCdcbn0pO1xuZXhwb3J0IGNvbnN0IHJlc2l6ZV9vYnNlcnZlcl9kZXZpY2VfcGl4ZWxfY29udGVudF9ib3ggPSAvKiBAX19QVVJFX18gKi8gbmV3IFJlc2l6ZU9ic2VydmVyU2luZ2xldG9uKFxuXHR7IGJveDogJ2RldmljZS1waXhlbC1jb250ZW50LWJveCcgfVxuKTtcbmV4cG9ydCB7IFJlc2l6ZU9ic2VydmVyU2luZ2xldG9uIH07XG5cbi8qKlxuICogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlX2NsYXNzKGVsZW1lbnQsIG5hbWUsIHRvZ2dsZSkge1xuXHQvLyBUaGUgYCEhYCBpcyByZXF1aXJlZCBiZWNhdXNlIGFuIGB1bmRlZmluZWRgIGZsYWcgbWVhbnMgZmxpcHBpbmcgdGhlIGN1cnJlbnQgc3RhdGUuXG5cdGVsZW1lbnQuY2xhc3NMaXN0LnRvZ2dsZShuYW1lLCAhIXRvZ2dsZSk7XG59XG5cbi8qKlxuICogQHRlbXBsYXRlIFRcbiAqIEBwYXJhbSB7c3RyaW5nfSB0eXBlXG4gKiBAcGFyYW0ge1R9IFtkZXRhaWxdXG4gKiBAcGFyYW0ge3sgYnViYmxlcz86IGJvb2xlYW4sIGNhbmNlbGFibGU/OiBib29sZWFuIH19IFtvcHRpb25zXVxuICogQHJldHVybnMge0N1c3RvbUV2ZW50PFQ+fVxuICovXG5leHBvcnQgZnVuY3Rpb24gY3VzdG9tX2V2ZW50KHR5cGUsIGRldGFpbCwgeyBidWJibGVzID0gZmFsc2UsIGNhbmNlbGFibGUgPSBmYWxzZSB9ID0ge30pIHtcblx0cmV0dXJuIG5ldyBDdXN0b21FdmVudCh0eXBlLCB7IGRldGFpbCwgYnViYmxlcywgY2FuY2VsYWJsZSB9KTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge3N0cmluZ30gc2VsZWN0b3JcbiAqIEBwYXJhbSB7SFRNTEVsZW1lbnR9IHBhcmVudFxuICogQHJldHVybnMge0NoaWxkTm9kZUFycmF5fVxuICovXG5leHBvcnQgZnVuY3Rpb24gcXVlcnlfc2VsZWN0b3JfYWxsKHNlbGVjdG9yLCBwYXJlbnQgPSBkb2N1bWVudC5ib2R5KSB7XG5cdHJldHVybiBBcnJheS5mcm9tKHBhcmVudC5xdWVyeVNlbGVjdG9yQWxsKHNlbGVjdG9yKSk7XG59XG5cbi8qKlxuICogQHBhcmFtIHtzdHJpbmd9IG5vZGVJZFxuICogQHBhcmFtIHtIVE1MRWxlbWVudH0gaGVhZFxuICogQHJldHVybnMge2FueVtdfVxuICovXG5leHBvcnQgZnVuY3Rpb24gaGVhZF9zZWxlY3Rvcihub2RlSWQsIGhlYWQpIHtcblx0Y29uc3QgcmVzdWx0ID0gW107XG5cdGxldCBzdGFydGVkID0gMDtcblx0Zm9yIChjb25zdCBub2RlIG9mIGhlYWQuY2hpbGROb2Rlcykge1xuXHRcdGlmIChub2RlLm5vZGVUeXBlID09PSA4IC8qIGNvbW1lbnQgbm9kZSAqLykge1xuXHRcdFx0Y29uc3QgY29tbWVudCA9IG5vZGUudGV4dENvbnRlbnQudHJpbSgpO1xuXHRcdFx0aWYgKGNvbW1lbnQgPT09IGBIRUFEXyR7bm9kZUlkfV9FTkRgKSB7XG5cdFx0XHRcdHN0YXJ0ZWQgLT0gMTtcblx0XHRcdFx0cmVzdWx0LnB1c2gobm9kZSk7XG5cdFx0XHR9IGVsc2UgaWYgKGNvbW1lbnQgPT09IGBIRUFEXyR7bm9kZUlkfV9TVEFSVGApIHtcblx0XHRcdFx0c3RhcnRlZCArPSAxO1xuXHRcdFx0XHRyZXN1bHQucHVzaChub2RlKTtcblx0XHRcdH1cblx0XHR9IGVsc2UgaWYgKHN0YXJ0ZWQgPiAwKSB7XG5cdFx0XHRyZXN1bHQucHVzaChub2RlKTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIHJlc3VsdDtcbn1cbi8qKiAqL1xuZXhwb3J0IGNsYXNzIEh0bWxUYWcge1xuXHQvKipcblx0ICogQHByaXZhdGVcblx0ICogQGRlZmF1bHQgZmFsc2Vcblx0ICovXG5cdGlzX3N2ZyA9IGZhbHNlO1xuXHQvKiogcGFyZW50IGZvciBjcmVhdGluZyBub2RlICovXG5cdGUgPSB1bmRlZmluZWQ7XG5cdC8qKiBodG1sIHRhZyBub2RlcyAqL1xuXHRuID0gdW5kZWZpbmVkO1xuXHQvKiogdGFyZ2V0ICovXG5cdHQgPSB1bmRlZmluZWQ7XG5cdC8qKiBhbmNob3IgKi9cblx0YSA9IHVuZGVmaW5lZDtcblx0Y29uc3RydWN0b3IoaXNfc3ZnID0gZmFsc2UpIHtcblx0XHR0aGlzLmlzX3N2ZyA9IGlzX3N2Zztcblx0XHR0aGlzLmUgPSB0aGlzLm4gPSBudWxsO1xuXHR9XG5cblx0LyoqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBodG1sXG5cdCAqIEByZXR1cm5zIHt2b2lkfVxuXHQgKi9cblx0YyhodG1sKSB7XG5cdFx0dGhpcy5oKGh0bWwpO1xuXHR9XG5cblx0LyoqXG5cdCAqIEBwYXJhbSB7c3RyaW5nfSBodG1sXG5cdCAqIEBwYXJhbSB7SFRNTEVsZW1lbnQgfCBTVkdFbGVtZW50fSB0YXJnZXRcblx0ICogQHBhcmFtIHtIVE1MRWxlbWVudCB8IFNWR0VsZW1lbnR9IGFuY2hvclxuXHQgKiBAcmV0dXJucyB7dm9pZH1cblx0ICovXG5cdG0oaHRtbCwgdGFyZ2V0LCBhbmNob3IgPSBudWxsKSB7XG5cdFx0aWYgKCF0aGlzLmUpIHtcblx0XHRcdGlmICh0aGlzLmlzX3N2Zylcblx0XHRcdFx0dGhpcy5lID0gc3ZnX2VsZW1lbnQoLyoqIEB0eXBlIHtrZXlvZiBTVkdFbGVtZW50VGFnTmFtZU1hcH0gKi8gKHRhcmdldC5ub2RlTmFtZSkpO1xuXHRcdFx0LyoqICM3MzY0ICB0YXJnZXQgZm9yIDx0ZW1wbGF0ZT4gbWF5IGJlIHByb3ZpZGVkIGFzICNkb2N1bWVudC1mcmFnbWVudCgxMSkgKi8gZWxzZVxuXHRcdFx0XHR0aGlzLmUgPSBlbGVtZW50KFxuXHRcdFx0XHRcdC8qKiBAdHlwZSB7a2V5b2YgSFRNTEVsZW1lbnRUYWdOYW1lTWFwfSAqLyAoXG5cdFx0XHRcdFx0XHR0YXJnZXQubm9kZVR5cGUgPT09IDExID8gJ1RFTVBMQVRFJyA6IHRhcmdldC5ub2RlTmFtZVxuXHRcdFx0XHRcdClcblx0XHRcdFx0KTtcblx0XHRcdHRoaXMudCA9XG5cdFx0XHRcdHRhcmdldC50YWdOYW1lICE9PSAnVEVNUExBVEUnXG5cdFx0XHRcdFx0PyB0YXJnZXRcblx0XHRcdFx0XHQ6IC8qKiBAdHlwZSB7SFRNTFRlbXBsYXRlRWxlbWVudH0gKi8gKHRhcmdldCkuY29udGVudDtcblx0XHRcdHRoaXMuYyhodG1sKTtcblx0XHR9XG5cdFx0dGhpcy5pKGFuY2hvcik7XG5cdH1cblxuXHQvKipcblx0ICogQHBhcmFtIHtzdHJpbmd9IGh0bWxcblx0ICogQHJldHVybnMge3ZvaWR9XG5cdCAqL1xuXHRoKGh0bWwpIHtcblx0XHR0aGlzLmUuaW5uZXJIVE1MID0gaHRtbDtcblx0XHR0aGlzLm4gPSBBcnJheS5mcm9tKFxuXHRcdFx0dGhpcy5lLm5vZGVOYW1lID09PSAnVEVNUExBVEUnID8gdGhpcy5lLmNvbnRlbnQuY2hpbGROb2RlcyA6IHRoaXMuZS5jaGlsZE5vZGVzXG5cdFx0KTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcmV0dXJucyB7dm9pZH0gKi9cblx0aShhbmNob3IpIHtcblx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMubi5sZW5ndGg7IGkgKz0gMSkge1xuXHRcdFx0aW5zZXJ0KHRoaXMudCwgdGhpcy5uW2ldLCBhbmNob3IpO1xuXHRcdH1cblx0fVxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge3N0cmluZ30gaHRtbFxuXHQgKiBAcmV0dXJucyB7dm9pZH1cblx0ICovXG5cdHAoaHRtbCkge1xuXHRcdHRoaXMuZCgpO1xuXHRcdHRoaXMuaChodG1sKTtcblx0XHR0aGlzLmkodGhpcy5hKTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcmV0dXJucyB7dm9pZH0gKi9cblx0ZCgpIHtcblx0XHR0aGlzLm4uZm9yRWFjaChkZXRhY2gpO1xuXHR9XG59XG5cbmV4cG9ydCBjbGFzcyBIdG1sVGFnSHlkcmF0aW9uIGV4dGVuZHMgSHRtbFRhZyB7XG5cdC8qKiBAdHlwZSB7RWxlbWVudFtdfSBoeWRyYXRpb24gY2xhaW1lZCBub2RlcyAqL1xuXHRsID0gdW5kZWZpbmVkO1xuXG5cdGNvbnN0cnVjdG9yKGlzX3N2ZyA9IGZhbHNlLCBjbGFpbWVkX25vZGVzKSB7XG5cdFx0c3VwZXIoaXNfc3ZnKTtcblx0XHR0aGlzLmUgPSB0aGlzLm4gPSBudWxsO1xuXHRcdHRoaXMubCA9IGNsYWltZWRfbm9kZXM7XG5cdH1cblxuXHQvKipcblx0ICogQHBhcmFtIHtzdHJpbmd9IGh0bWxcblx0ICogQHJldHVybnMge3ZvaWR9XG5cdCAqL1xuXHRjKGh0bWwpIHtcblx0XHRpZiAodGhpcy5sKSB7XG5cdFx0XHR0aGlzLm4gPSB0aGlzLmw7XG5cdFx0fSBlbHNlIHtcblx0XHRcdHN1cGVyLmMoaHRtbCk7XG5cdFx0fVxuXHR9XG5cblx0LyoqXG5cdCAqIEByZXR1cm5zIHt2b2lkfSAqL1xuXHRpKGFuY2hvcikge1xuXHRcdGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5uLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0XHRpbnNlcnRfaHlkcmF0aW9uKHRoaXMudCwgdGhpcy5uW2ldLCBhbmNob3IpO1xuXHRcdH1cblx0fVxufVxuXG4vKipcbiAqIEBwYXJhbSB7TmFtZWROb2RlTWFwfSBhdHRyaWJ1dGVzXG4gKiBAcmV0dXJucyB7e319XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBhdHRyaWJ1dGVfdG9fb2JqZWN0KGF0dHJpYnV0ZXMpIHtcblx0Y29uc3QgcmVzdWx0ID0ge307XG5cdGZvciAoY29uc3QgYXR0cmlidXRlIG9mIGF0dHJpYnV0ZXMpIHtcblx0XHRyZXN1bHRbYXR0cmlidXRlLm5hbWVdID0gYXR0cmlidXRlLnZhbHVlO1xuXHR9XG5cdHJldHVybiByZXN1bHQ7XG59XG5cbmNvbnN0IGVzY2FwZWQgPSB7XG5cdCdcIic6ICcmcXVvdDsnLFxuXHQnJic6ICcmYW1wOycsXG5cdCc8JzogJyZsdDsnXG59O1xuXG5jb25zdCByZWdleF9hdHRyaWJ1dGVfY2hhcmFjdGVyc190b19lc2NhcGUgPSAvW1wiJjxdL2c7XG5cbi8qKlxuICogTm90ZSB0aGF0IHRoZSBhdHRyaWJ1dGUgaXRzZWxmIHNob3VsZCBiZSBzdXJyb3VuZGVkIGluIGRvdWJsZSBxdW90ZXNcbiAqIEBwYXJhbSB7YW55fSBhdHRyaWJ1dGVcbiAqL1xuZnVuY3Rpb24gZXNjYXBlX2F0dHJpYnV0ZShhdHRyaWJ1dGUpIHtcblx0cmV0dXJuIFN0cmluZyhhdHRyaWJ1dGUpLnJlcGxhY2UocmVnZXhfYXR0cmlidXRlX2NoYXJhY3RlcnNfdG9fZXNjYXBlLCAobWF0Y2gpID0+IGVzY2FwZWRbbWF0Y2hdKTtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge1JlY29yZDxzdHJpbmcsIHN0cmluZz59IGF0dHJpYnV0ZXNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHN0cmluZ2lmeV9zcHJlYWQoYXR0cmlidXRlcykge1xuXHRsZXQgc3RyID0gJyAnO1xuXHRmb3IgKGNvbnN0IGtleSBpbiBhdHRyaWJ1dGVzKSB7XG5cdFx0aWYgKGF0dHJpYnV0ZXNba2V5XSAhPSBudWxsKSB7XG5cdFx0XHRzdHIgKz0gYCR7a2V5fT1cIiR7ZXNjYXBlX2F0dHJpYnV0ZShhdHRyaWJ1dGVzW2tleV0pfVwiIGA7XG5cdFx0fVxuXHR9XG5cblx0cmV0dXJuIHN0cjtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge0hUTUxFbGVtZW50fSBlbGVtZW50XG4gKiBAcmV0dXJucyB7e319XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRfY3VzdG9tX2VsZW1lbnRzX3Nsb3RzKGVsZW1lbnQpIHtcblx0Y29uc3QgcmVzdWx0ID0ge307XG5cdGVsZW1lbnQuY2hpbGROb2Rlcy5mb3JFYWNoKFxuXHRcdC8qKiBAcGFyYW0ge0VsZW1lbnR9IG5vZGUgKi8gKG5vZGUpID0+IHtcblx0XHRcdHJlc3VsdFtub2RlLnNsb3QgfHwgJ2RlZmF1bHQnXSA9IHRydWU7XG5cdFx0fVxuXHQpO1xuXHRyZXR1cm4gcmVzdWx0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29uc3RydWN0X3N2ZWx0ZV9jb21wb25lbnQoY29tcG9uZW50LCBwcm9wcykge1xuXHRyZXR1cm4gbmV3IGNvbXBvbmVudChwcm9wcyk7XG59XG5cbi8qKlxuICogQHR5cGVkZWYge05vZGUgJiB7XG4gKiBcdGNsYWltX29yZGVyPzogbnVtYmVyO1xuICogXHRoeWRyYXRlX2luaXQ/OiB0cnVlO1xuICogXHRhY3R1YWxfZW5kX2NoaWxkPzogTm9kZUV4O1xuICogXHRjaGlsZE5vZGVzOiBOb2RlTGlzdE9mPE5vZGVFeD47XG4gKiB9fSBOb2RlRXhcbiAqL1xuXG4vKiogQHR5cGVkZWYge0NoaWxkTm9kZSAmIE5vZGVFeH0gQ2hpbGROb2RlRXggKi9cblxuLyoqIEB0eXBlZGVmIHtOb2RlRXggJiB7IGNsYWltX29yZGVyOiBudW1iZXIgfX0gTm9kZUV4MiAqL1xuXG4vKipcbiAqIEB0eXBlZGVmIHtDaGlsZE5vZGVFeFtdICYge1xuICogXHRjbGFpbV9pbmZvPzoge1xuICogXHRcdGxhc3RfaW5kZXg6IG51bWJlcjtcbiAqIFx0XHR0b3RhbF9jbGFpbWVkOiBudW1iZXI7XG4gKiBcdH07XG4gKiB9fSBDaGlsZE5vZGVBcnJheVxuICovXG4iLCAiaW1wb3J0IHsgY3VzdG9tX2V2ZW50IH0gZnJvbSAnLi9kb20uanMnO1xuXG5leHBvcnQgbGV0IGN1cnJlbnRfY29tcG9uZW50O1xuXG4vKiogQHJldHVybnMge3ZvaWR9ICovXG5leHBvcnQgZnVuY3Rpb24gc2V0X2N1cnJlbnRfY29tcG9uZW50KGNvbXBvbmVudCkge1xuXHRjdXJyZW50X2NvbXBvbmVudCA9IGNvbXBvbmVudDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldF9jdXJyZW50X2NvbXBvbmVudCgpIHtcblx0aWYgKCFjdXJyZW50X2NvbXBvbmVudCkgdGhyb3cgbmV3IEVycm9yKCdGdW5jdGlvbiBjYWxsZWQgb3V0c2lkZSBjb21wb25lbnQgaW5pdGlhbGl6YXRpb24nKTtcblx0cmV0dXJuIGN1cnJlbnRfY29tcG9uZW50O1xufVxuXG4vKipcbiAqIFNjaGVkdWxlcyBhIGNhbGxiYWNrIHRvIHJ1biBpbW1lZGlhdGVseSBiZWZvcmUgdGhlIGNvbXBvbmVudCBpcyB1cGRhdGVkIGFmdGVyIGFueSBzdGF0ZSBjaGFuZ2UuXG4gKlxuICogVGhlIGZpcnN0IHRpbWUgdGhlIGNhbGxiYWNrIHJ1bnMgd2lsbCBiZSBiZWZvcmUgdGhlIGluaXRpYWwgYG9uTW91bnRgXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI2JlZm9yZXVwZGF0ZVxuICogQHBhcmFtIHsoKSA9PiBhbnl9IGZuXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJlZm9yZVVwZGF0ZShmbikge1xuXHRnZXRfY3VycmVudF9jb21wb25lbnQoKS4kJC5iZWZvcmVfdXBkYXRlLnB1c2goZm4pO1xufVxuXG4vKipcbiAqIFRoZSBgb25Nb3VudGAgZnVuY3Rpb24gc2NoZWR1bGVzIGEgY2FsbGJhY2sgdG8gcnVuIGFzIHNvb24gYXMgdGhlIGNvbXBvbmVudCBoYXMgYmVlbiBtb3VudGVkIHRvIHRoZSBET00uXG4gKiBJdCBtdXN0IGJlIGNhbGxlZCBkdXJpbmcgdGhlIGNvbXBvbmVudCdzIGluaXRpYWxpc2F0aW9uIChidXQgZG9lc24ndCBuZWVkIHRvIGxpdmUgKmluc2lkZSogdGhlIGNvbXBvbmVudDtcbiAqIGl0IGNhbiBiZSBjYWxsZWQgZnJvbSBhbiBleHRlcm5hbCBtb2R1bGUpLlxuICpcbiAqIElmIGEgZnVuY3Rpb24gaXMgcmV0dXJuZWQgX3N5bmNocm9ub3VzbHlfIGZyb20gYG9uTW91bnRgLCBpdCB3aWxsIGJlIGNhbGxlZCB3aGVuIHRoZSBjb21wb25lbnQgaXMgdW5tb3VudGVkLlxuICpcbiAqIGBvbk1vdW50YCBkb2VzIG5vdCBydW4gaW5zaWRlIGEgW3NlcnZlci1zaWRlIGNvbXBvbmVudF0oL2RvY3MjcnVuLXRpbWUtc2VydmVyLXNpZGUtY29tcG9uZW50LWFwaSkuXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI29ubW91bnRcbiAqIEB0ZW1wbGF0ZSBUXG4gKiBAcGFyYW0geygpID0+IGltcG9ydCgnLi9wcml2YXRlLmpzJykuTm90RnVuY3Rpb248VD4gfCBQcm9taXNlPGltcG9ydCgnLi9wcml2YXRlLmpzJykuTm90RnVuY3Rpb248VD4+IHwgKCgpID0+IGFueSl9IGZuXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9uTW91bnQoZm4pIHtcblx0Z2V0X2N1cnJlbnRfY29tcG9uZW50KCkuJCQub25fbW91bnQucHVzaChmbik7XG59XG5cbi8qKlxuICogU2NoZWR1bGVzIGEgY2FsbGJhY2sgdG8gcnVuIGltbWVkaWF0ZWx5IGFmdGVyIHRoZSBjb21wb25lbnQgaGFzIGJlZW4gdXBkYXRlZC5cbiAqXG4gKiBUaGUgZmlyc3QgdGltZSB0aGUgY2FsbGJhY2sgcnVucyB3aWxsIGJlIGFmdGVyIHRoZSBpbml0aWFsIGBvbk1vdW50YFxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZSNhZnRlcnVwZGF0ZVxuICogQHBhcmFtIHsoKSA9PiBhbnl9IGZuXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFmdGVyVXBkYXRlKGZuKSB7XG5cdGdldF9jdXJyZW50X2NvbXBvbmVudCgpLiQkLmFmdGVyX3VwZGF0ZS5wdXNoKGZuKTtcbn1cblxuLyoqXG4gKiBTY2hlZHVsZXMgYSBjYWxsYmFjayB0byBydW4gaW1tZWRpYXRlbHkgYmVmb3JlIHRoZSBjb21wb25lbnQgaXMgdW5tb3VudGVkLlxuICpcbiAqIE91dCBvZiBgb25Nb3VudGAsIGBiZWZvcmVVcGRhdGVgLCBgYWZ0ZXJVcGRhdGVgIGFuZCBgb25EZXN0cm95YCwgdGhpcyBpcyB0aGVcbiAqIG9ubHkgb25lIHRoYXQgcnVucyBpbnNpZGUgYSBzZXJ2ZXItc2lkZSBjb21wb25lbnQuXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI29uZGVzdHJveVxuICogQHBhcmFtIHsoKSA9PiBhbnl9IGZuXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9uRGVzdHJveShmbikge1xuXHRnZXRfY3VycmVudF9jb21wb25lbnQoKS4kJC5vbl9kZXN0cm95LnB1c2goZm4pO1xufVxuXG4vKipcbiAqIENyZWF0ZXMgYW4gZXZlbnQgZGlzcGF0Y2hlciB0aGF0IGNhbiBiZSB1c2VkIHRvIGRpc3BhdGNoIFtjb21wb25lbnQgZXZlbnRzXSgvZG9jcyN0ZW1wbGF0ZS1zeW50YXgtY29tcG9uZW50LWRpcmVjdGl2ZXMtb24tZXZlbnRuYW1lKS5cbiAqIEV2ZW50IGRpc3BhdGNoZXJzIGFyZSBmdW5jdGlvbnMgdGhhdCBjYW4gdGFrZSB0d28gYXJndW1lbnRzOiBgbmFtZWAgYW5kIGBkZXRhaWxgLlxuICpcbiAqIENvbXBvbmVudCBldmVudHMgY3JlYXRlZCB3aXRoIGBjcmVhdGVFdmVudERpc3BhdGNoZXJgIGNyZWF0ZSBhXG4gKiBbQ3VzdG9tRXZlbnRdKGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0FQSS9DdXN0b21FdmVudCkuXG4gKiBUaGVzZSBldmVudHMgZG8gbm90IFtidWJibGVdKGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvTGVhcm4vSmF2YVNjcmlwdC9CdWlsZGluZ19ibG9ja3MvRXZlbnRzI0V2ZW50X2J1YmJsaW5nX2FuZF9jYXB0dXJlKS5cbiAqIFRoZSBgZGV0YWlsYCBhcmd1bWVudCBjb3JyZXNwb25kcyB0byB0aGUgW0N1c3RvbUV2ZW50LmRldGFpbF0oaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvQVBJL0N1c3RvbUV2ZW50L2RldGFpbClcbiAqIHByb3BlcnR5IGFuZCBjYW4gY29udGFpbiBhbnkgdHlwZSBvZiBkYXRhLlxuICpcbiAqIFRoZSBldmVudCBkaXNwYXRjaGVyIGNhbiBiZSB0eXBlZCB0byBuYXJyb3cgdGhlIGFsbG93ZWQgZXZlbnQgbmFtZXMgYW5kIHRoZSB0eXBlIG9mIHRoZSBgZGV0YWlsYCBhcmd1bWVudDpcbiAqIGBgYHRzXG4gKiBjb25zdCBkaXNwYXRjaCA9IGNyZWF0ZUV2ZW50RGlzcGF0Y2hlcjx7XG4gKiAgbG9hZGVkOiBuZXZlcjsgLy8gZG9lcyBub3QgdGFrZSBhIGRldGFpbCBhcmd1bWVudFxuICogIGNoYW5nZTogc3RyaW5nOyAvLyB0YWtlcyBhIGRldGFpbCBhcmd1bWVudCBvZiB0eXBlIHN0cmluZywgd2hpY2ggaXMgcmVxdWlyZWRcbiAqICBvcHRpb25hbDogbnVtYmVyIHwgbnVsbDsgLy8gdGFrZXMgYW4gb3B0aW9uYWwgZGV0YWlsIGFyZ3VtZW50IG9mIHR5cGUgbnVtYmVyXG4gKiB9PigpO1xuICogYGBgXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI2NyZWF0ZWV2ZW50ZGlzcGF0Y2hlclxuICogQHRlbXBsYXRlIHtSZWNvcmQ8c3RyaW5nLCBhbnk+fSBbRXZlbnRNYXA9YW55XVxuICogQHJldHVybnMge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5FdmVudERpc3BhdGNoZXI8RXZlbnRNYXA+fVxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRXZlbnREaXNwYXRjaGVyKCkge1xuXHRjb25zdCBjb21wb25lbnQgPSBnZXRfY3VycmVudF9jb21wb25lbnQoKTtcblx0cmV0dXJuICh0eXBlLCBkZXRhaWwsIHsgY2FuY2VsYWJsZSA9IGZhbHNlIH0gPSB7fSkgPT4ge1xuXHRcdGNvbnN0IGNhbGxiYWNrcyA9IGNvbXBvbmVudC4kJC5jYWxsYmFja3NbdHlwZV07XG5cdFx0aWYgKGNhbGxiYWNrcykge1xuXHRcdFx0Ly8gVE9ETyBhcmUgdGhlcmUgc2l0dWF0aW9ucyB3aGVyZSBldmVudHMgY291bGQgYmUgZGlzcGF0Y2hlZFxuXHRcdFx0Ly8gaW4gYSBzZXJ2ZXIgKG5vbi1ET00pIGVudmlyb25tZW50P1xuXHRcdFx0Y29uc3QgZXZlbnQgPSBjdXN0b21fZXZlbnQoLyoqIEB0eXBlIHtzdHJpbmd9ICovICh0eXBlKSwgZGV0YWlsLCB7IGNhbmNlbGFibGUgfSk7XG5cdFx0XHRjYWxsYmFja3Muc2xpY2UoKS5mb3JFYWNoKChmbikgPT4ge1xuXHRcdFx0XHRmbi5jYWxsKGNvbXBvbmVudCwgZXZlbnQpO1xuXHRcdFx0fSk7XG5cdFx0XHRyZXR1cm4gIWV2ZW50LmRlZmF1bHRQcmV2ZW50ZWQ7XG5cdFx0fVxuXHRcdHJldHVybiB0cnVlO1xuXHR9O1xufVxuXG4vKipcbiAqIEFzc29jaWF0ZXMgYW4gYXJiaXRyYXJ5IGBjb250ZXh0YCBvYmplY3Qgd2l0aCB0aGUgY3VycmVudCBjb21wb25lbnQgYW5kIHRoZSBzcGVjaWZpZWQgYGtleWBcbiAqIGFuZCByZXR1cm5zIHRoYXQgb2JqZWN0LiBUaGUgY29udGV4dCBpcyB0aGVuIGF2YWlsYWJsZSB0byBjaGlsZHJlbiBvZiB0aGUgY29tcG9uZW50XG4gKiAoaW5jbHVkaW5nIHNsb3R0ZWQgY29udGVudCkgd2l0aCBgZ2V0Q29udGV4dGAuXG4gKlxuICogTGlrZSBsaWZlY3ljbGUgZnVuY3Rpb25zLCB0aGlzIG11c3QgYmUgY2FsbGVkIGR1cmluZyBjb21wb25lbnQgaW5pdGlhbGlzYXRpb24uXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI3NldGNvbnRleHRcbiAqIEB0ZW1wbGF0ZSBUXG4gKiBAcGFyYW0ge2FueX0ga2V5XG4gKiBAcGFyYW0ge1R9IGNvbnRleHRcbiAqIEByZXR1cm5zIHtUfVxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0Q29udGV4dChrZXksIGNvbnRleHQpIHtcblx0Z2V0X2N1cnJlbnRfY29tcG9uZW50KCkuJCQuY29udGV4dC5zZXQoa2V5LCBjb250ZXh0KTtcblx0cmV0dXJuIGNvbnRleHQ7XG59XG5cbi8qKlxuICogUmV0cmlldmVzIHRoZSBjb250ZXh0IHRoYXQgYmVsb25ncyB0byB0aGUgY2xvc2VzdCBwYXJlbnQgY29tcG9uZW50IHdpdGggdGhlIHNwZWNpZmllZCBga2V5YC5cbiAqIE11c3QgYmUgY2FsbGVkIGR1cmluZyBjb21wb25lbnQgaW5pdGlhbGlzYXRpb24uXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI2dldGNvbnRleHRcbiAqIEB0ZW1wbGF0ZSBUXG4gKiBAcGFyYW0ge2FueX0ga2V5XG4gKiBAcmV0dXJucyB7VH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldENvbnRleHQoa2V5KSB7XG5cdHJldHVybiBnZXRfY3VycmVudF9jb21wb25lbnQoKS4kJC5jb250ZXh0LmdldChrZXkpO1xufVxuXG4vKipcbiAqIFJldHJpZXZlcyB0aGUgd2hvbGUgY29udGV4dCBtYXAgdGhhdCBiZWxvbmdzIHRvIHRoZSBjbG9zZXN0IHBhcmVudCBjb21wb25lbnQuXG4gKiBNdXN0IGJlIGNhbGxlZCBkdXJpbmcgY29tcG9uZW50IGluaXRpYWxpc2F0aW9uLiBVc2VmdWwsIGZvciBleGFtcGxlLCBpZiB5b3VcbiAqIHByb2dyYW1tYXRpY2FsbHkgY3JlYXRlIGEgY29tcG9uZW50IGFuZCB3YW50IHRvIHBhc3MgdGhlIGV4aXN0aW5nIGNvbnRleHQgdG8gaXQuXG4gKlxuICogaHR0cHM6Ly9zdmVsdGUuZGV2L2RvY3Mvc3ZlbHRlI2dldGFsbGNvbnRleHRzXG4gKiBAdGVtcGxhdGUge01hcDxhbnksIGFueT59IFtUPU1hcDxhbnksIGFueT5dXG4gKiBAcmV0dXJucyB7VH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEFsbENvbnRleHRzKCkge1xuXHRyZXR1cm4gZ2V0X2N1cnJlbnRfY29tcG9uZW50KCkuJCQuY29udGV4dDtcbn1cblxuLyoqXG4gKiBDaGVja3Mgd2hldGhlciBhIGdpdmVuIGBrZXlgIGhhcyBiZWVuIHNldCBpbiB0aGUgY29udGV4dCBvZiBhIHBhcmVudCBjb21wb25lbnQuXG4gKiBNdXN0IGJlIGNhbGxlZCBkdXJpbmcgY29tcG9uZW50IGluaXRpYWxpc2F0aW9uLlxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZSNoYXNjb250ZXh0XG4gKiBAcGFyYW0ge2FueX0ga2V5XG4gKiBAcmV0dXJucyB7Ym9vbGVhbn1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGhhc0NvbnRleHQoa2V5KSB7XG5cdHJldHVybiBnZXRfY3VycmVudF9jb21wb25lbnQoKS4kJC5jb250ZXh0LmhhcyhrZXkpO1xufVxuXG4vLyBUT0RPIGZpZ3VyZSBvdXQgaWYgd2Ugc3RpbGwgd2FudCB0byBzdXBwb3J0XG4vLyBzaG9ydGhhbmQgZXZlbnRzLCBvciBpZiB3ZSB3YW50IHRvIGltcGxlbWVudFxuLy8gYSByZWFsIGJ1YmJsaW5nIG1lY2hhbmlzbVxuLyoqXG4gKiBAcGFyYW0gY29tcG9uZW50XG4gKiBAcGFyYW0gZXZlbnRcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gYnViYmxlKGNvbXBvbmVudCwgZXZlbnQpIHtcblx0Y29uc3QgY2FsbGJhY2tzID0gY29tcG9uZW50LiQkLmNhbGxiYWNrc1tldmVudC50eXBlXTtcblx0aWYgKGNhbGxiYWNrcykge1xuXHRcdC8vIEB0cy1pZ25vcmVcblx0XHRjYWxsYmFja3Muc2xpY2UoKS5mb3JFYWNoKChmbikgPT4gZm4uY2FsbCh0aGlzLCBldmVudCkpO1xuXHR9XG59XG4iLCAiaW1wb3J0IHsgcnVuX2FsbCB9IGZyb20gJy4vdXRpbHMuanMnO1xuaW1wb3J0IHsgY3VycmVudF9jb21wb25lbnQsIHNldF9jdXJyZW50X2NvbXBvbmVudCB9IGZyb20gJy4vbGlmZWN5Y2xlLmpzJztcblxuZXhwb3J0IGNvbnN0IGRpcnR5X2NvbXBvbmVudHMgPSBbXTtcbmV4cG9ydCBjb25zdCBpbnRyb3MgPSB7IGVuYWJsZWQ6IGZhbHNlIH07XG5leHBvcnQgY29uc3QgYmluZGluZ19jYWxsYmFja3MgPSBbXTtcblxubGV0IHJlbmRlcl9jYWxsYmFja3MgPSBbXTtcblxuY29uc3QgZmx1c2hfY2FsbGJhY2tzID0gW107XG5cbmNvbnN0IHJlc29sdmVkX3Byb21pc2UgPSAvKiBAX19QVVJFX18gKi8gUHJvbWlzZS5yZXNvbHZlKCk7XG5cbmxldCB1cGRhdGVfc2NoZWR1bGVkID0gZmFsc2U7XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBzY2hlZHVsZV91cGRhdGUoKSB7XG5cdGlmICghdXBkYXRlX3NjaGVkdWxlZCkge1xuXHRcdHVwZGF0ZV9zY2hlZHVsZWQgPSB0cnVlO1xuXHRcdHJlc29sdmVkX3Byb21pc2UudGhlbihmbHVzaCk7XG5cdH1cbn1cblxuLyoqIEByZXR1cm5zIHtQcm9taXNlPHZvaWQ+fSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRpY2soKSB7XG5cdHNjaGVkdWxlX3VwZGF0ZSgpO1xuXHRyZXR1cm4gcmVzb2x2ZWRfcHJvbWlzZTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZF9yZW5kZXJfY2FsbGJhY2soZm4pIHtcblx0cmVuZGVyX2NhbGxiYWNrcy5wdXNoKGZuKTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZF9mbHVzaF9jYWxsYmFjayhmbikge1xuXHRmbHVzaF9jYWxsYmFja3MucHVzaChmbik7XG59XG5cbi8vIGZsdXNoKCkgY2FsbHMgY2FsbGJhY2tzIGluIHRoaXMgb3JkZXI6XG4vLyAxLiBBbGwgYmVmb3JlVXBkYXRlIGNhbGxiYWNrcywgaW4gb3JkZXI6IHBhcmVudHMgYmVmb3JlIGNoaWxkcmVuXG4vLyAyLiBBbGwgYmluZDp0aGlzIGNhbGxiYWNrcywgaW4gcmV2ZXJzZSBvcmRlcjogY2hpbGRyZW4gYmVmb3JlIHBhcmVudHMuXG4vLyAzLiBBbGwgYWZ0ZXJVcGRhdGUgY2FsbGJhY2tzLCBpbiBvcmRlcjogcGFyZW50cyBiZWZvcmUgY2hpbGRyZW4uIEVYQ0VQVFxuLy8gICAgZm9yIGFmdGVyVXBkYXRlcyBjYWxsZWQgZHVyaW5nIHRoZSBpbml0aWFsIG9uTW91bnQsIHdoaWNoIGFyZSBjYWxsZWQgaW5cbi8vICAgIHJldmVyc2Ugb3JkZXI6IGNoaWxkcmVuIGJlZm9yZSBwYXJlbnRzLlxuLy8gU2luY2UgY2FsbGJhY2tzIG1pZ2h0IHVwZGF0ZSBjb21wb25lbnQgdmFsdWVzLCB3aGljaCBjb3VsZCB0cmlnZ2VyIGFub3RoZXJcbi8vIGNhbGwgdG8gZmx1c2goKSwgdGhlIGZvbGxvd2luZyBzdGVwcyBndWFyZCBhZ2FpbnN0IHRoaXM6XG4vLyAxLiBEdXJpbmcgYmVmb3JlVXBkYXRlLCBhbnkgdXBkYXRlZCBjb21wb25lbnRzIHdpbGwgYmUgYWRkZWQgdG8gdGhlXG4vLyAgICBkaXJ0eV9jb21wb25lbnRzIGFycmF5IGFuZCB3aWxsIGNhdXNlIGEgcmVlbnRyYW50IGNhbGwgdG8gZmx1c2goKS4gQmVjYXVzZVxuLy8gICAgdGhlIGZsdXNoIGluZGV4IGlzIGtlcHQgb3V0c2lkZSB0aGUgZnVuY3Rpb24sIHRoZSByZWVudHJhbnQgY2FsbCB3aWxsIHBpY2tcbi8vICAgIHVwIHdoZXJlIHRoZSBlYXJsaWVyIGNhbGwgbGVmdCBvZmYgYW5kIGdvIHRocm91Z2ggYWxsIGRpcnR5IGNvbXBvbmVudHMuIFRoZVxuLy8gICAgY3VycmVudF9jb21wb25lbnQgdmFsdWUgaXMgc2F2ZWQgYW5kIHJlc3RvcmVkIHNvIHRoYXQgdGhlIHJlZW50cmFudCBjYWxsIHdpbGxcbi8vICAgIG5vdCBpbnRlcmZlcmUgd2l0aCB0aGUgXCJwYXJlbnRcIiBmbHVzaCgpIGNhbGwuXG4vLyAyLiBiaW5kOnRoaXMgY2FsbGJhY2tzIGNhbm5vdCB0cmlnZ2VyIG5ldyBmbHVzaCgpIGNhbGxzLlxuLy8gMy4gRHVyaW5nIGFmdGVyVXBkYXRlLCBhbnkgdXBkYXRlZCBjb21wb25lbnRzIHdpbGwgTk9UIGhhdmUgdGhlaXIgYWZ0ZXJVcGRhdGVcbi8vICAgIGNhbGxiYWNrIGNhbGxlZCBhIHNlY29uZCB0aW1lOyB0aGUgc2Vlbl9jYWxsYmFja3Mgc2V0LCBvdXRzaWRlIHRoZSBmbHVzaCgpXG4vLyAgICBmdW5jdGlvbiwgZ3VhcmFudGVlcyB0aGlzIGJlaGF2aW9yLlxuY29uc3Qgc2Vlbl9jYWxsYmFja3MgPSBuZXcgU2V0KCk7XG5cbmxldCBmbHVzaGlkeCA9IDA7IC8vIERvICpub3QqIG1vdmUgdGhpcyBpbnNpZGUgdGhlIGZsdXNoKCkgZnVuY3Rpb25cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZsdXNoKCkge1xuXHQvLyBEbyBub3QgcmVlbnRlciBmbHVzaCB3aGlsZSBkaXJ0eSBjb21wb25lbnRzIGFyZSB1cGRhdGVkLCBhcyB0aGlzIGNhblxuXHQvLyByZXN1bHQgaW4gYW4gaW5maW5pdGUgbG9vcC4gSW5zdGVhZCwgbGV0IHRoZSBpbm5lciBmbHVzaCBoYW5kbGUgaXQuXG5cdC8vIFJlZW50cmFuY3kgaXMgb2sgYWZ0ZXJ3YXJkcyBmb3IgYmluZGluZ3MgZXRjLlxuXHRpZiAoZmx1c2hpZHggIT09IDApIHtcblx0XHRyZXR1cm47XG5cdH1cblx0Y29uc3Qgc2F2ZWRfY29tcG9uZW50ID0gY3VycmVudF9jb21wb25lbnQ7XG5cdGRvIHtcblx0XHQvLyBmaXJzdCwgY2FsbCBiZWZvcmVVcGRhdGUgZnVuY3Rpb25zXG5cdFx0Ly8gYW5kIHVwZGF0ZSBjb21wb25lbnRzXG5cdFx0dHJ5IHtcblx0XHRcdHdoaWxlIChmbHVzaGlkeCA8IGRpcnR5X2NvbXBvbmVudHMubGVuZ3RoKSB7XG5cdFx0XHRcdGNvbnN0IGNvbXBvbmVudCA9IGRpcnR5X2NvbXBvbmVudHNbZmx1c2hpZHhdO1xuXHRcdFx0XHRmbHVzaGlkeCsrO1xuXHRcdFx0XHRzZXRfY3VycmVudF9jb21wb25lbnQoY29tcG9uZW50KTtcblx0XHRcdFx0dXBkYXRlKGNvbXBvbmVudC4kJCk7XG5cdFx0XHR9XG5cdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0Ly8gcmVzZXQgZGlydHkgc3RhdGUgdG8gbm90IGVuZCB1cCBpbiBhIGRlYWRsb2NrZWQgc3RhdGUgYW5kIHRoZW4gcmV0aHJvd1xuXHRcdFx0ZGlydHlfY29tcG9uZW50cy5sZW5ndGggPSAwO1xuXHRcdFx0Zmx1c2hpZHggPSAwO1xuXHRcdFx0dGhyb3cgZTtcblx0XHR9XG5cdFx0c2V0X2N1cnJlbnRfY29tcG9uZW50KG51bGwpO1xuXHRcdGRpcnR5X2NvbXBvbmVudHMubGVuZ3RoID0gMDtcblx0XHRmbHVzaGlkeCA9IDA7XG5cdFx0d2hpbGUgKGJpbmRpbmdfY2FsbGJhY2tzLmxlbmd0aCkgYmluZGluZ19jYWxsYmFja3MucG9wKCkoKTtcblx0XHQvLyB0aGVuLCBvbmNlIGNvbXBvbmVudHMgYXJlIHVwZGF0ZWQsIGNhbGxcblx0XHQvLyBhZnRlclVwZGF0ZSBmdW5jdGlvbnMuIFRoaXMgbWF5IGNhdXNlXG5cdFx0Ly8gc3Vic2VxdWVudCB1cGRhdGVzLi4uXG5cdFx0Zm9yIChsZXQgaSA9IDA7IGkgPCByZW5kZXJfY2FsbGJhY2tzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0XHRjb25zdCBjYWxsYmFjayA9IHJlbmRlcl9jYWxsYmFja3NbaV07XG5cdFx0XHRpZiAoIXNlZW5fY2FsbGJhY2tzLmhhcyhjYWxsYmFjaykpIHtcblx0XHRcdFx0Ly8gLi4uc28gZ3VhcmQgYWdhaW5zdCBpbmZpbml0ZSBsb29wc1xuXHRcdFx0XHRzZWVuX2NhbGxiYWNrcy5hZGQoY2FsbGJhY2spO1xuXHRcdFx0XHRjYWxsYmFjaygpO1xuXHRcdFx0fVxuXHRcdH1cblx0XHRyZW5kZXJfY2FsbGJhY2tzLmxlbmd0aCA9IDA7XG5cdH0gd2hpbGUgKGRpcnR5X2NvbXBvbmVudHMubGVuZ3RoKTtcblx0d2hpbGUgKGZsdXNoX2NhbGxiYWNrcy5sZW5ndGgpIHtcblx0XHRmbHVzaF9jYWxsYmFja3MucG9wKCkoKTtcblx0fVxuXHR1cGRhdGVfc2NoZWR1bGVkID0gZmFsc2U7XG5cdHNlZW5fY2FsbGJhY2tzLmNsZWFyKCk7XG5cdHNldF9jdXJyZW50X2NvbXBvbmVudChzYXZlZF9jb21wb25lbnQpO1xufVxuXG4vKiogQHJldHVybnMge3ZvaWR9ICovXG5mdW5jdGlvbiB1cGRhdGUoJCQpIHtcblx0aWYgKCQkLmZyYWdtZW50ICE9PSBudWxsKSB7XG5cdFx0JCQudXBkYXRlKCk7XG5cdFx0cnVuX2FsbCgkJC5iZWZvcmVfdXBkYXRlKTtcblx0XHRjb25zdCBkaXJ0eSA9ICQkLmRpcnR5O1xuXHRcdCQkLmRpcnR5ID0gWy0xXTtcblx0XHQkJC5mcmFnbWVudCAmJiAkJC5mcmFnbWVudC5wKCQkLmN0eCwgZGlydHkpO1xuXHRcdCQkLmFmdGVyX3VwZGF0ZS5mb3JFYWNoKGFkZF9yZW5kZXJfY2FsbGJhY2spO1xuXHR9XG59XG5cbi8qKlxuICogVXNlZnVsIGZvciBleGFtcGxlIHRvIGV4ZWN1dGUgcmVtYWluaW5nIGBhZnRlclVwZGF0ZWAgY2FsbGJhY2tzIGJlZm9yZSBleGVjdXRpbmcgYGRlc3Ryb3lgLlxuICogQHBhcmFtIHtGdW5jdGlvbltdfSBmbnNcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gZmx1c2hfcmVuZGVyX2NhbGxiYWNrcyhmbnMpIHtcblx0Y29uc3QgZmlsdGVyZWQgPSBbXTtcblx0Y29uc3QgdGFyZ2V0cyA9IFtdO1xuXHRyZW5kZXJfY2FsbGJhY2tzLmZvckVhY2goKGMpID0+IChmbnMuaW5kZXhPZihjKSA9PT0gLTEgPyBmaWx0ZXJlZC5wdXNoKGMpIDogdGFyZ2V0cy5wdXNoKGMpKSk7XG5cdHRhcmdldHMuZm9yRWFjaCgoYykgPT4gYygpKTtcblx0cmVuZGVyX2NhbGxiYWNrcyA9IGZpbHRlcmVkO1xufVxuIiwgImltcG9ydCB7IGlkZW50aXR5IGFzIGxpbmVhciwgaXNfZnVuY3Rpb24sIG5vb3AsIHJ1bl9hbGwgfSBmcm9tICcuL3V0aWxzLmpzJztcbmltcG9ydCB7IG5vdyB9IGZyb20gJy4vZW52aXJvbm1lbnQuanMnO1xuaW1wb3J0IHsgbG9vcCB9IGZyb20gJy4vbG9vcC5qcyc7XG5pbXBvcnQgeyBjcmVhdGVfcnVsZSwgZGVsZXRlX3J1bGUgfSBmcm9tICcuL3N0eWxlX21hbmFnZXIuanMnO1xuaW1wb3J0IHsgY3VzdG9tX2V2ZW50IH0gZnJvbSAnLi9kb20uanMnO1xuaW1wb3J0IHsgYWRkX3JlbmRlcl9jYWxsYmFjayB9IGZyb20gJy4vc2NoZWR1bGVyLmpzJztcblxuLyoqXG4gKiBAdHlwZSB7UHJvbWlzZTx2b2lkPiB8IG51bGx9XG4gKi9cbmxldCBwcm9taXNlO1xuXG4vKipcbiAqIEByZXR1cm5zIHtQcm9taXNlPHZvaWQ+fVxuICovXG5mdW5jdGlvbiB3YWl0KCkge1xuXHRpZiAoIXByb21pc2UpIHtcblx0XHRwcm9taXNlID0gUHJvbWlzZS5yZXNvbHZlKCk7XG5cdFx0cHJvbWlzZS50aGVuKCgpID0+IHtcblx0XHRcdHByb21pc2UgPSBudWxsO1xuXHRcdH0pO1xuXHR9XG5cdHJldHVybiBwcm9taXNlO1xufVxuXG4vKipcbiAqIEBwYXJhbSB7RWxlbWVudH0gbm9kZVxuICogQHBhcmFtIHtJTlRSTyB8IE9VVFJPIHwgYm9vbGVhbn0gZGlyZWN0aW9uXG4gKiBAcGFyYW0geydzdGFydCcgfCAnZW5kJ30ga2luZFxuICogQHJldHVybnMge3ZvaWR9XG4gKi9cbmZ1bmN0aW9uIGRpc3BhdGNoKG5vZGUsIGRpcmVjdGlvbiwga2luZCkge1xuXHRub2RlLmRpc3BhdGNoRXZlbnQoY3VzdG9tX2V2ZW50KGAke2RpcmVjdGlvbiA/ICdpbnRybycgOiAnb3V0cm8nfSR7a2luZH1gKSk7XG59XG5cbmNvbnN0IG91dHJvaW5nID0gbmV3IFNldCgpO1xuXG4vKipcbiAqIEB0eXBlIHtPdXRyb31cbiAqL1xubGV0IG91dHJvcztcblxuLyoqXG4gKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBncm91cF9vdXRyb3MoKSB7XG5cdG91dHJvcyA9IHtcblx0XHRyOiAwLFxuXHRcdGM6IFtdLFxuXHRcdHA6IG91dHJvcyAvLyBwYXJlbnQgZ3JvdXBcblx0fTtcbn1cblxuLyoqXG4gKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBjaGVja19vdXRyb3MoKSB7XG5cdGlmICghb3V0cm9zLnIpIHtcblx0XHRydW5fYWxsKG91dHJvcy5jKTtcblx0fVxuXHRvdXRyb3MgPSBvdXRyb3MucDtcbn1cblxuLyoqXG4gKiBAcGFyYW0ge2ltcG9ydCgnLi9wcml2YXRlLmpzJykuRnJhZ21lbnR9IGJsb2NrXG4gKiBAcGFyYW0gezAgfCAxfSBbbG9jYWxdXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRyYW5zaXRpb25faW4oYmxvY2ssIGxvY2FsKSB7XG5cdGlmIChibG9jayAmJiBibG9jay5pKSB7XG5cdFx0b3V0cm9pbmcuZGVsZXRlKGJsb2NrKTtcblx0XHRibG9jay5pKGxvY2FsKTtcblx0fVxufVxuXG4vKipcbiAqIEBwYXJhbSB7aW1wb3J0KCcuL3ByaXZhdGUuanMnKS5GcmFnbWVudH0gYmxvY2tcbiAqIEBwYXJhbSB7MCB8IDF9IGxvY2FsXG4gKiBAcGFyYW0gezAgfCAxfSBbZGV0YWNoXVxuICogQHBhcmFtIHsoKSA9PiB2b2lkfSBbY2FsbGJhY2tdXG4gKiBAcmV0dXJucyB7dm9pZH1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRyYW5zaXRpb25fb3V0KGJsb2NrLCBsb2NhbCwgZGV0YWNoLCBjYWxsYmFjaykge1xuXHRpZiAoYmxvY2sgJiYgYmxvY2subykge1xuXHRcdGlmIChvdXRyb2luZy5oYXMoYmxvY2spKSByZXR1cm47XG5cdFx0b3V0cm9pbmcuYWRkKGJsb2NrKTtcblx0XHRvdXRyb3MuYy5wdXNoKCgpID0+IHtcblx0XHRcdG91dHJvaW5nLmRlbGV0ZShibG9jayk7XG5cdFx0XHRpZiAoY2FsbGJhY2spIHtcblx0XHRcdFx0aWYgKGRldGFjaCkgYmxvY2suZCgxKTtcblx0XHRcdFx0Y2FsbGJhY2soKTtcblx0XHRcdH1cblx0XHR9KTtcblx0XHRibG9jay5vKGxvY2FsKTtcblx0fSBlbHNlIGlmIChjYWxsYmFjaykge1xuXHRcdGNhbGxiYWNrKCk7XG5cdH1cbn1cblxuLyoqXG4gKiBAdHlwZSB7aW1wb3J0KCcuLi90cmFuc2l0aW9uL3B1YmxpYy5qcycpLlRyYW5zaXRpb25Db25maWd9XG4gKi9cbmNvbnN0IG51bGxfdHJhbnNpdGlvbiA9IHsgZHVyYXRpb246IDAgfTtcblxuLyoqXG4gKiBAcGFyYW0ge0VsZW1lbnQgJiBFbGVtZW50Q1NTSW5saW5lU3R5bGV9IG5vZGVcbiAqIEBwYXJhbSB7VHJhbnNpdGlvbkZufSBmblxuICogQHBhcmFtIHthbnl9IHBhcmFtc1xuICogQHJldHVybnMge3sgc3RhcnQoKTogdm9pZDsgaW52YWxpZGF0ZSgpOiB2b2lkOyBlbmQoKTogdm9pZDsgfX1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZV9pbl90cmFuc2l0aW9uKG5vZGUsIGZuLCBwYXJhbXMpIHtcblx0LyoqXG5cdCAqIEB0eXBlIHtUcmFuc2l0aW9uT3B0aW9uc30gKi9cblx0Y29uc3Qgb3B0aW9ucyA9IHsgZGlyZWN0aW9uOiAnaW4nIH07XG5cdGxldCBjb25maWcgPSBmbihub2RlLCBwYXJhbXMsIG9wdGlvbnMpO1xuXHRsZXQgcnVubmluZyA9IGZhbHNlO1xuXHRsZXQgYW5pbWF0aW9uX25hbWU7XG5cdGxldCB0YXNrO1xuXHRsZXQgdWlkID0gMDtcblxuXHQvKipcblx0ICogQHJldHVybnMge3ZvaWR9ICovXG5cdGZ1bmN0aW9uIGNsZWFudXAoKSB7XG5cdFx0aWYgKGFuaW1hdGlvbl9uYW1lKSBkZWxldGVfcnVsZShub2RlLCBhbmltYXRpb25fbmFtZSk7XG5cdH1cblxuXHQvKipcblx0ICogQHJldHVybnMge3ZvaWR9ICovXG5cdGZ1bmN0aW9uIGdvKCkge1xuXHRcdGNvbnN0IHtcblx0XHRcdGRlbGF5ID0gMCxcblx0XHRcdGR1cmF0aW9uID0gMzAwLFxuXHRcdFx0ZWFzaW5nID0gbGluZWFyLFxuXHRcdFx0dGljayA9IG5vb3AsXG5cdFx0XHRjc3Ncblx0XHR9ID0gY29uZmlnIHx8IG51bGxfdHJhbnNpdGlvbjtcblx0XHRpZiAoY3NzKSBhbmltYXRpb25fbmFtZSA9IGNyZWF0ZV9ydWxlKG5vZGUsIDAsIDEsIGR1cmF0aW9uLCBkZWxheSwgZWFzaW5nLCBjc3MsIHVpZCsrKTtcblx0XHR0aWNrKDAsIDEpO1xuXHRcdGNvbnN0IHN0YXJ0X3RpbWUgPSBub3coKSArIGRlbGF5O1xuXHRcdGNvbnN0IGVuZF90aW1lID0gc3RhcnRfdGltZSArIGR1cmF0aW9uO1xuXHRcdGlmICh0YXNrKSB0YXNrLmFib3J0KCk7XG5cdFx0cnVubmluZyA9IHRydWU7XG5cdFx0YWRkX3JlbmRlcl9jYWxsYmFjaygoKSA9PiBkaXNwYXRjaChub2RlLCB0cnVlLCAnc3RhcnQnKSk7XG5cdFx0dGFzayA9IGxvb3AoKG5vdykgPT4ge1xuXHRcdFx0aWYgKHJ1bm5pbmcpIHtcblx0XHRcdFx0aWYgKG5vdyA+PSBlbmRfdGltZSkge1xuXHRcdFx0XHRcdHRpY2soMSwgMCk7XG5cdFx0XHRcdFx0ZGlzcGF0Y2gobm9kZSwgdHJ1ZSwgJ2VuZCcpO1xuXHRcdFx0XHRcdGNsZWFudXAoKTtcblx0XHRcdFx0XHRyZXR1cm4gKHJ1bm5pbmcgPSBmYWxzZSk7XG5cdFx0XHRcdH1cblx0XHRcdFx0aWYgKG5vdyA+PSBzdGFydF90aW1lKSB7XG5cdFx0XHRcdFx0Y29uc3QgdCA9IGVhc2luZygobm93IC0gc3RhcnRfdGltZSkgLyBkdXJhdGlvbik7XG5cdFx0XHRcdFx0dGljayh0LCAxIC0gdCk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBydW5uaW5nO1xuXHRcdH0pO1xuXHR9XG5cdGxldCBzdGFydGVkID0gZmFsc2U7XG5cdHJldHVybiB7XG5cdFx0c3RhcnQoKSB7XG5cdFx0XHRpZiAoc3RhcnRlZCkgcmV0dXJuO1xuXHRcdFx0c3RhcnRlZCA9IHRydWU7XG5cdFx0XHRkZWxldGVfcnVsZShub2RlKTtcblx0XHRcdGlmIChpc19mdW5jdGlvbihjb25maWcpKSB7XG5cdFx0XHRcdGNvbmZpZyA9IGNvbmZpZyhvcHRpb25zKTtcblx0XHRcdFx0d2FpdCgpLnRoZW4oZ28pO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Z28oKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdGludmFsaWRhdGUoKSB7XG5cdFx0XHRzdGFydGVkID0gZmFsc2U7XG5cdFx0fSxcblx0XHRlbmQoKSB7XG5cdFx0XHRpZiAocnVubmluZykge1xuXHRcdFx0XHRjbGVhbnVwKCk7XG5cdFx0XHRcdHJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cdH07XG59XG5cbi8qKlxuICogQHBhcmFtIHtFbGVtZW50ICYgRWxlbWVudENTU0lubGluZVN0eWxlfSBub2RlXG4gKiBAcGFyYW0ge1RyYW5zaXRpb25Gbn0gZm5cbiAqIEBwYXJhbSB7YW55fSBwYXJhbXNcbiAqIEByZXR1cm5zIHt7IGVuZChyZXNldDogYW55KTogdm9pZDsgfX1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZV9vdXRfdHJhbnNpdGlvbihub2RlLCBmbiwgcGFyYW1zKSB7XG5cdC8qKiBAdHlwZSB7VHJhbnNpdGlvbk9wdGlvbnN9ICovXG5cdGNvbnN0IG9wdGlvbnMgPSB7IGRpcmVjdGlvbjogJ291dCcgfTtcblx0bGV0IGNvbmZpZyA9IGZuKG5vZGUsIHBhcmFtcywgb3B0aW9ucyk7XG5cdGxldCBydW5uaW5nID0gdHJ1ZTtcblx0bGV0IGFuaW1hdGlvbl9uYW1lO1xuXHRjb25zdCBncm91cCA9IG91dHJvcztcblx0Z3JvdXAuciArPSAxO1xuXHQvKiogQHR5cGUge2Jvb2xlYW59ICovXG5cdGxldCBvcmlnaW5hbF9pbmVydF92YWx1ZTtcblxuXHQvKipcblx0ICogQHJldHVybnMge3ZvaWR9ICovXG5cdGZ1bmN0aW9uIGdvKCkge1xuXHRcdGNvbnN0IHtcblx0XHRcdGRlbGF5ID0gMCxcblx0XHRcdGR1cmF0aW9uID0gMzAwLFxuXHRcdFx0ZWFzaW5nID0gbGluZWFyLFxuXHRcdFx0dGljayA9IG5vb3AsXG5cdFx0XHRjc3Ncblx0XHR9ID0gY29uZmlnIHx8IG51bGxfdHJhbnNpdGlvbjtcblxuXHRcdGlmIChjc3MpIGFuaW1hdGlvbl9uYW1lID0gY3JlYXRlX3J1bGUobm9kZSwgMSwgMCwgZHVyYXRpb24sIGRlbGF5LCBlYXNpbmcsIGNzcyk7XG5cblx0XHRjb25zdCBzdGFydF90aW1lID0gbm93KCkgKyBkZWxheTtcblx0XHRjb25zdCBlbmRfdGltZSA9IHN0YXJ0X3RpbWUgKyBkdXJhdGlvbjtcblx0XHRhZGRfcmVuZGVyX2NhbGxiYWNrKCgpID0+IGRpc3BhdGNoKG5vZGUsIGZhbHNlLCAnc3RhcnQnKSk7XG5cblx0XHRpZiAoJ2luZXJ0JyBpbiBub2RlKSB7XG5cdFx0XHRvcmlnaW5hbF9pbmVydF92YWx1ZSA9IC8qKiBAdHlwZSB7SFRNTEVsZW1lbnR9ICovIChub2RlKS5pbmVydDtcblx0XHRcdG5vZGUuaW5lcnQgPSB0cnVlO1xuXHRcdH1cblxuXHRcdGxvb3AoKG5vdykgPT4ge1xuXHRcdFx0aWYgKHJ1bm5pbmcpIHtcblx0XHRcdFx0aWYgKG5vdyA+PSBlbmRfdGltZSkge1xuXHRcdFx0XHRcdHRpY2soMCwgMSk7XG5cdFx0XHRcdFx0ZGlzcGF0Y2gobm9kZSwgZmFsc2UsICdlbmQnKTtcblx0XHRcdFx0XHRpZiAoIS0tZ3JvdXAucikge1xuXHRcdFx0XHRcdFx0Ly8gdGhpcyB3aWxsIHJlc3VsdCBpbiBgZW5kKClgIGJlaW5nIGNhbGxlZCxcblx0XHRcdFx0XHRcdC8vIHNvIHdlIGRvbid0IG5lZWQgdG8gY2xlYW4gdXAgaGVyZVxuXHRcdFx0XHRcdFx0cnVuX2FsbChncm91cC5jKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0cmV0dXJuIGZhbHNlO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChub3cgPj0gc3RhcnRfdGltZSkge1xuXHRcdFx0XHRcdGNvbnN0IHQgPSBlYXNpbmcoKG5vdyAtIHN0YXJ0X3RpbWUpIC8gZHVyYXRpb24pO1xuXHRcdFx0XHRcdHRpY2soMSAtIHQsIHQpO1xuXHRcdFx0XHR9XG5cdFx0XHR9XG5cdFx0XHRyZXR1cm4gcnVubmluZztcblx0XHR9KTtcblx0fVxuXG5cdGlmIChpc19mdW5jdGlvbihjb25maWcpKSB7XG5cdFx0d2FpdCgpLnRoZW4oKCkgPT4ge1xuXHRcdFx0Ly8gQHRzLWlnbm9yZVxuXHRcdFx0Y29uZmlnID0gY29uZmlnKG9wdGlvbnMpO1xuXHRcdFx0Z28oKTtcblx0XHR9KTtcblx0fSBlbHNlIHtcblx0XHRnbygpO1xuXHR9XG5cblx0cmV0dXJuIHtcblx0XHRlbmQocmVzZXQpIHtcblx0XHRcdGlmIChyZXNldCAmJiAnaW5lcnQnIGluIG5vZGUpIHtcblx0XHRcdFx0bm9kZS5pbmVydCA9IG9yaWdpbmFsX2luZXJ0X3ZhbHVlO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHJlc2V0ICYmIGNvbmZpZy50aWNrKSB7XG5cdFx0XHRcdGNvbmZpZy50aWNrKDEsIDApO1xuXHRcdFx0fVxuXHRcdFx0aWYgKHJ1bm5pbmcpIHtcblx0XHRcdFx0aWYgKGFuaW1hdGlvbl9uYW1lKSBkZWxldGVfcnVsZShub2RlLCBhbmltYXRpb25fbmFtZSk7XG5cdFx0XHRcdHJ1bm5pbmcgPSBmYWxzZTtcblx0XHRcdH1cblx0XHR9XG5cdH07XG59XG5cbi8qKlxuICogQHBhcmFtIHtFbGVtZW50ICYgRWxlbWVudENTU0lubGluZVN0eWxlfSBub2RlXG4gKiBAcGFyYW0ge1RyYW5zaXRpb25Gbn0gZm5cbiAqIEBwYXJhbSB7YW55fSBwYXJhbXNcbiAqIEBwYXJhbSB7Ym9vbGVhbn0gaW50cm9cbiAqIEByZXR1cm5zIHt7IHJ1bihiOiAwIHwgMSk6IHZvaWQ7IGVuZCgpOiB2b2lkOyB9fVxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlX2JpZGlyZWN0aW9uYWxfdHJhbnNpdGlvbihub2RlLCBmbiwgcGFyYW1zLCBpbnRybykge1xuXHQvKipcblx0ICogQHR5cGUge1RyYW5zaXRpb25PcHRpb25zfSAqL1xuXHRjb25zdCBvcHRpb25zID0geyBkaXJlY3Rpb246ICdib3RoJyB9O1xuXHRsZXQgY29uZmlnID0gZm4obm9kZSwgcGFyYW1zLCBvcHRpb25zKTtcblx0bGV0IHQgPSBpbnRybyA/IDAgOiAxO1xuXG5cdC8qKlxuXHQgKiBAdHlwZSB7UHJvZ3JhbSB8IG51bGx9ICovXG5cdGxldCBydW5uaW5nX3Byb2dyYW0gPSBudWxsO1xuXG5cdC8qKlxuXHQgKiBAdHlwZSB7UGVuZGluZ1Byb2dyYW0gfCBudWxsfSAqL1xuXHRsZXQgcGVuZGluZ19wcm9ncmFtID0gbnVsbDtcblx0bGV0IGFuaW1hdGlvbl9uYW1lID0gbnVsbDtcblxuXHQvKiogQHR5cGUge2Jvb2xlYW59ICovXG5cdGxldCBvcmlnaW5hbF9pbmVydF92YWx1ZTtcblxuXHQvKipcblx0ICogQHJldHVybnMge3ZvaWR9ICovXG5cdGZ1bmN0aW9uIGNsZWFyX2FuaW1hdGlvbigpIHtcblx0XHRpZiAoYW5pbWF0aW9uX25hbWUpIGRlbGV0ZV9ydWxlKG5vZGUsIGFuaW1hdGlvbl9uYW1lKTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge1BlbmRpbmdQcm9ncmFtfSBwcm9ncmFtXG5cdCAqIEBwYXJhbSB7bnVtYmVyfSBkdXJhdGlvblxuXHQgKiBAcmV0dXJucyB7UHJvZ3JhbX1cblx0ICovXG5cdGZ1bmN0aW9uIGluaXQocHJvZ3JhbSwgZHVyYXRpb24pIHtcblx0XHRjb25zdCBkID0gLyoqIEB0eXBlIHtQcm9ncmFtWydkJ119ICovIChwcm9ncmFtLmIgLSB0KTtcblx0XHRkdXJhdGlvbiAqPSBNYXRoLmFicyhkKTtcblx0XHRyZXR1cm4ge1xuXHRcdFx0YTogdCxcblx0XHRcdGI6IHByb2dyYW0uYixcblx0XHRcdGQsXG5cdFx0XHRkdXJhdGlvbixcblx0XHRcdHN0YXJ0OiBwcm9ncmFtLnN0YXJ0LFxuXHRcdFx0ZW5kOiBwcm9ncmFtLnN0YXJ0ICsgZHVyYXRpb24sXG5cdFx0XHRncm91cDogcHJvZ3JhbS5ncm91cFxuXHRcdH07XG5cdH1cblxuXHQvKipcblx0ICogQHBhcmFtIHtJTlRSTyB8IE9VVFJPfSBiXG5cdCAqIEByZXR1cm5zIHt2b2lkfVxuXHQgKi9cblx0ZnVuY3Rpb24gZ28oYikge1xuXHRcdGNvbnN0IHtcblx0XHRcdGRlbGF5ID0gMCxcblx0XHRcdGR1cmF0aW9uID0gMzAwLFxuXHRcdFx0ZWFzaW5nID0gbGluZWFyLFxuXHRcdFx0dGljayA9IG5vb3AsXG5cdFx0XHRjc3Ncblx0XHR9ID0gY29uZmlnIHx8IG51bGxfdHJhbnNpdGlvbjtcblxuXHRcdC8qKlxuXHRcdCAqIEB0eXBlIHtQZW5kaW5nUHJvZ3JhbX0gKi9cblx0XHRjb25zdCBwcm9ncmFtID0ge1xuXHRcdFx0c3RhcnQ6IG5vdygpICsgZGVsYXksXG5cdFx0XHRiXG5cdFx0fTtcblxuXHRcdGlmICghYikge1xuXHRcdFx0Ly8gQHRzLWlnbm9yZSB0b2RvOiBpbXByb3ZlIHR5cGluZ3Ncblx0XHRcdHByb2dyYW0uZ3JvdXAgPSBvdXRyb3M7XG5cdFx0XHRvdXRyb3MuciArPSAxO1xuXHRcdH1cblxuXHRcdGlmICgnaW5lcnQnIGluIG5vZGUpIHtcblx0XHRcdGlmIChiKSB7XG5cdFx0XHRcdGlmIChvcmlnaW5hbF9pbmVydF92YWx1ZSAhPT0gdW5kZWZpbmVkKSB7XG5cdFx0XHRcdFx0Ly8gYWJvcnRlZC9yZXZlcnNlZCBvdXRybyBcdTIwMTQgcmVzdG9yZSBwcmV2aW91cyBpbmVydCB2YWx1ZVxuXHRcdFx0XHRcdG5vZGUuaW5lcnQgPSBvcmlnaW5hbF9pbmVydF92YWx1ZTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0b3JpZ2luYWxfaW5lcnRfdmFsdWUgPSAvKiogQHR5cGUge0hUTUxFbGVtZW50fSAqLyAobm9kZSkuaW5lcnQ7XG5cdFx0XHRcdG5vZGUuaW5lcnQgPSB0cnVlO1xuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGlmIChydW5uaW5nX3Byb2dyYW0gfHwgcGVuZGluZ19wcm9ncmFtKSB7XG5cdFx0XHRwZW5kaW5nX3Byb2dyYW0gPSBwcm9ncmFtO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHQvLyBpZiB0aGlzIGlzIGFuIGludHJvLCBhbmQgdGhlcmUncyBhIGRlbGF5LCB3ZSBuZWVkIHRvIGRvXG5cdFx0XHQvLyBhbiBpbml0aWFsIHRpY2sgYW5kL29yIGFwcGx5IENTUyBhbmltYXRpb24gaW1tZWRpYXRlbHlcblx0XHRcdGlmIChjc3MpIHtcblx0XHRcdFx0Y2xlYXJfYW5pbWF0aW9uKCk7XG5cdFx0XHRcdGFuaW1hdGlvbl9uYW1lID0gY3JlYXRlX3J1bGUobm9kZSwgdCwgYiwgZHVyYXRpb24sIGRlbGF5LCBlYXNpbmcsIGNzcyk7XG5cdFx0XHR9XG5cdFx0XHRpZiAoYikgdGljaygwLCAxKTtcblx0XHRcdHJ1bm5pbmdfcHJvZ3JhbSA9IGluaXQocHJvZ3JhbSwgZHVyYXRpb24pO1xuXHRcdFx0YWRkX3JlbmRlcl9jYWxsYmFjaygoKSA9PiBkaXNwYXRjaChub2RlLCBiLCAnc3RhcnQnKSk7XG5cdFx0XHRsb29wKChub3cpID0+IHtcblx0XHRcdFx0aWYgKHBlbmRpbmdfcHJvZ3JhbSAmJiBub3cgPiBwZW5kaW5nX3Byb2dyYW0uc3RhcnQpIHtcblx0XHRcdFx0XHRydW5uaW5nX3Byb2dyYW0gPSBpbml0KHBlbmRpbmdfcHJvZ3JhbSwgZHVyYXRpb24pO1xuXHRcdFx0XHRcdHBlbmRpbmdfcHJvZ3JhbSA9IG51bGw7XG5cdFx0XHRcdFx0ZGlzcGF0Y2gobm9kZSwgcnVubmluZ19wcm9ncmFtLmIsICdzdGFydCcpO1xuXHRcdFx0XHRcdGlmIChjc3MpIHtcblx0XHRcdFx0XHRcdGNsZWFyX2FuaW1hdGlvbigpO1xuXHRcdFx0XHRcdFx0YW5pbWF0aW9uX25hbWUgPSBjcmVhdGVfcnVsZShcblx0XHRcdFx0XHRcdFx0bm9kZSxcblx0XHRcdFx0XHRcdFx0dCxcblx0XHRcdFx0XHRcdFx0cnVubmluZ19wcm9ncmFtLmIsXG5cdFx0XHRcdFx0XHRcdHJ1bm5pbmdfcHJvZ3JhbS5kdXJhdGlvbixcblx0XHRcdFx0XHRcdFx0MCxcblx0XHRcdFx0XHRcdFx0ZWFzaW5nLFxuXHRcdFx0XHRcdFx0XHRjb25maWcuY3NzXG5cdFx0XHRcdFx0XHQpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHRpZiAocnVubmluZ19wcm9ncmFtKSB7XG5cdFx0XHRcdFx0aWYgKG5vdyA+PSBydW5uaW5nX3Byb2dyYW0uZW5kKSB7XG5cdFx0XHRcdFx0XHR0aWNrKCh0ID0gcnVubmluZ19wcm9ncmFtLmIpLCAxIC0gdCk7XG5cdFx0XHRcdFx0XHRkaXNwYXRjaChub2RlLCBydW5uaW5nX3Byb2dyYW0uYiwgJ2VuZCcpO1xuXHRcdFx0XHRcdFx0aWYgKCFwZW5kaW5nX3Byb2dyYW0pIHtcblx0XHRcdFx0XHRcdFx0Ly8gd2UncmUgZG9uZVxuXHRcdFx0XHRcdFx0XHRpZiAocnVubmluZ19wcm9ncmFtLmIpIHtcblx0XHRcdFx0XHRcdFx0XHQvLyBpbnRybyBcdTIwMTQgd2UgY2FuIHRpZHkgdXAgaW1tZWRpYXRlbHlcblx0XHRcdFx0XHRcdFx0XHRjbGVhcl9hbmltYXRpb24oKTtcblx0XHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0XHQvLyBvdXRybyBcdTIwMTQgbmVlZHMgdG8gYmUgY29vcmRpbmF0ZWRcblx0XHRcdFx0XHRcdFx0XHRpZiAoIS0tcnVubmluZ19wcm9ncmFtLmdyb3VwLnIpIHJ1bl9hbGwocnVubmluZ19wcm9ncmFtLmdyb3VwLmMpO1xuXHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRydW5uaW5nX3Byb2dyYW0gPSBudWxsO1xuXHRcdFx0XHRcdH0gZWxzZSBpZiAobm93ID49IHJ1bm5pbmdfcHJvZ3JhbS5zdGFydCkge1xuXHRcdFx0XHRcdFx0Y29uc3QgcCA9IG5vdyAtIHJ1bm5pbmdfcHJvZ3JhbS5zdGFydDtcblx0XHRcdFx0XHRcdHQgPSBydW5uaW5nX3Byb2dyYW0uYSArIHJ1bm5pbmdfcHJvZ3JhbS5kICogZWFzaW5nKHAgLyBydW5uaW5nX3Byb2dyYW0uZHVyYXRpb24pO1xuXHRcdFx0XHRcdFx0dGljayh0LCAxIC0gdCk7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiAhIShydW5uaW5nX3Byb2dyYW0gfHwgcGVuZGluZ19wcm9ncmFtKTtcblx0XHRcdH0pO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4ge1xuXHRcdHJ1bihiKSB7XG5cdFx0XHRpZiAoaXNfZnVuY3Rpb24oY29uZmlnKSkge1xuXHRcdFx0XHR3YWl0KCkudGhlbigoKSA9PiB7XG5cdFx0XHRcdFx0Y29uc3Qgb3B0cyA9IHsgZGlyZWN0aW9uOiBiID8gJ2luJyA6ICdvdXQnIH07XG5cdFx0XHRcdFx0Ly8gQHRzLWlnbm9yZVxuXHRcdFx0XHRcdGNvbmZpZyA9IGNvbmZpZyhvcHRzKTtcblx0XHRcdFx0XHRnbyhiKTtcblx0XHRcdFx0fSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRnbyhiKTtcblx0XHRcdH1cblx0XHR9LFxuXHRcdGVuZCgpIHtcblx0XHRcdGNsZWFyX2FuaW1hdGlvbigpO1xuXHRcdFx0cnVubmluZ19wcm9ncmFtID0gcGVuZGluZ19wcm9ncmFtID0gbnVsbDtcblx0XHR9XG5cdH07XG59XG5cbi8qKiBAdHlwZWRlZiB7MX0gSU5UUk8gKi9cbi8qKiBAdHlwZWRlZiB7MH0gT1VUUk8gKi9cbi8qKiBAdHlwZWRlZiB7eyBkaXJlY3Rpb246ICdpbicgfCAnb3V0JyB8ICdib3RoJyB9fSBUcmFuc2l0aW9uT3B0aW9ucyAqL1xuLyoqIEB0eXBlZGVmIHsobm9kZTogRWxlbWVudCwgcGFyYW1zOiBhbnksIG9wdGlvbnM6IFRyYW5zaXRpb25PcHRpb25zKSA9PiBpbXBvcnQoJy4uL3RyYW5zaXRpb24vcHVibGljLmpzJykuVHJhbnNpdGlvbkNvbmZpZ30gVHJhbnNpdGlvbkZuICovXG5cbi8qKlxuICogQHR5cGVkZWYge09iamVjdH0gT3V0cm9cbiAqIEBwcm9wZXJ0eSB7bnVtYmVyfSByXG4gKiBAcHJvcGVydHkge0Z1bmN0aW9uW119IGNcbiAqIEBwcm9wZXJ0eSB7T2JqZWN0fSBwXG4gKi9cblxuLyoqXG4gKiBAdHlwZWRlZiB7T2JqZWN0fSBQZW5kaW5nUHJvZ3JhbVxuICogQHByb3BlcnR5IHtudW1iZXJ9IHN0YXJ0XG4gKiBAcHJvcGVydHkge0lOVFJPfE9VVFJPfSBiXG4gKiBAcHJvcGVydHkge091dHJvfSBbZ3JvdXBdXG4gKi9cblxuLyoqXG4gKiBAdHlwZWRlZiB7T2JqZWN0fSBQcm9ncmFtXG4gKiBAcHJvcGVydHkge251bWJlcn0gYVxuICogQHByb3BlcnR5IHtJTlRST3xPVVRST30gYlxuICogQHByb3BlcnR5IHsxfC0xfSBkXG4gKiBAcHJvcGVydHkge251bWJlcn0gZHVyYXRpb25cbiAqIEBwcm9wZXJ0eSB7bnVtYmVyfSBzdGFydFxuICogQHByb3BlcnR5IHtudW1iZXJ9IGVuZFxuICogQHByb3BlcnR5IHtPdXRyb30gW2dyb3VwXVxuICovXG4iLCAiaW1wb3J0IHsgdHJhbnNpdGlvbl9pbiwgdHJhbnNpdGlvbl9vdXQgfSBmcm9tICcuL3RyYW5zaXRpb25zLmpzJztcbmltcG9ydCB7IHJ1bl9hbGwgfSBmcm9tICcuL3V0aWxzLmpzJztcblxuLy8gZ2VuZXJhbCBlYWNoIGZ1bmN0aW9uczpcblxuZXhwb3J0IGZ1bmN0aW9uIGVuc3VyZV9hcnJheV9saWtlKGFycmF5X2xpa2Vfb3JfaXRlcmF0b3IpIHtcblx0cmV0dXJuIGFycmF5X2xpa2Vfb3JfaXRlcmF0b3I/Lmxlbmd0aCAhPT0gdW5kZWZpbmVkXG5cdFx0PyBhcnJheV9saWtlX29yX2l0ZXJhdG9yXG5cdFx0OiBBcnJheS5mcm9tKGFycmF5X2xpa2Vfb3JfaXRlcmF0b3IpO1xufVxuXG4vLyBrZXllZCBlYWNoIGZ1bmN0aW9uczpcblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlc3Ryb3lfYmxvY2soYmxvY2ssIGxvb2t1cCkge1xuXHRibG9jay5kKDEpO1xuXHRsb29rdXAuZGVsZXRlKGJsb2NrLmtleSk7XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBvdXRyb19hbmRfZGVzdHJveV9ibG9jayhibG9jaywgbG9va3VwKSB7XG5cdHRyYW5zaXRpb25fb3V0KGJsb2NrLCAxLCAxLCAoKSA9PiB7XG5cdFx0bG9va3VwLmRlbGV0ZShibG9jay5rZXkpO1xuXHR9KTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpeF9hbmRfZGVzdHJveV9ibG9jayhibG9jaywgbG9va3VwKSB7XG5cdGJsb2NrLmYoKTtcblx0ZGVzdHJveV9ibG9jayhibG9jaywgbG9va3VwKTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGZpeF9hbmRfb3V0cm9fYW5kX2Rlc3Ryb3lfYmxvY2soYmxvY2ssIGxvb2t1cCkge1xuXHRibG9jay5mKCk7XG5cdG91dHJvX2FuZF9kZXN0cm95X2Jsb2NrKGJsb2NrLCBsb29rdXApO1xufVxuXG4vKiogQHJldHVybnMge2FueVtdfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZV9rZXllZF9lYWNoKFxuXHRvbGRfYmxvY2tzLFxuXHRkaXJ0eSxcblx0Z2V0X2tleSxcblx0ZHluYW1pYyxcblx0Y3R4LFxuXHRsaXN0LFxuXHRsb29rdXAsXG5cdG5vZGUsXG5cdGRlc3Ryb3ksXG5cdGNyZWF0ZV9lYWNoX2Jsb2NrLFxuXHRuZXh0LFxuXHRnZXRfY29udGV4dFxuKSB7XG5cdGxldCBvID0gb2xkX2Jsb2Nrcy5sZW5ndGg7XG5cdGxldCBuID0gbGlzdC5sZW5ndGg7XG5cdGxldCBpID0gbztcblx0Y29uc3Qgb2xkX2luZGV4ZXMgPSB7fTtcblx0d2hpbGUgKGktLSkgb2xkX2luZGV4ZXNbb2xkX2Jsb2Nrc1tpXS5rZXldID0gaTtcblx0Y29uc3QgbmV3X2Jsb2NrcyA9IFtdO1xuXHRjb25zdCBuZXdfbG9va3VwID0gbmV3IE1hcCgpO1xuXHRjb25zdCBkZWx0YXMgPSBuZXcgTWFwKCk7XG5cdGNvbnN0IHVwZGF0ZXMgPSBbXTtcblx0aSA9IG47XG5cdHdoaWxlIChpLS0pIHtcblx0XHRjb25zdCBjaGlsZF9jdHggPSBnZXRfY29udGV4dChjdHgsIGxpc3QsIGkpO1xuXHRcdGNvbnN0IGtleSA9IGdldF9rZXkoY2hpbGRfY3R4KTtcblx0XHRsZXQgYmxvY2sgPSBsb29rdXAuZ2V0KGtleSk7XG5cdFx0aWYgKCFibG9jaykge1xuXHRcdFx0YmxvY2sgPSBjcmVhdGVfZWFjaF9ibG9jayhrZXksIGNoaWxkX2N0eCk7XG5cdFx0XHRibG9jay5jKCk7XG5cdFx0fSBlbHNlIGlmIChkeW5hbWljKSB7XG5cdFx0XHQvLyBkZWZlciB1cGRhdGVzIHVudGlsIGFsbCB0aGUgRE9NIHNodWZmbGluZyBpcyBkb25lXG5cdFx0XHR1cGRhdGVzLnB1c2goKCkgPT4gYmxvY2sucChjaGlsZF9jdHgsIGRpcnR5KSk7XG5cdFx0fVxuXHRcdG5ld19sb29rdXAuc2V0KGtleSwgKG5ld19ibG9ja3NbaV0gPSBibG9jaykpO1xuXHRcdGlmIChrZXkgaW4gb2xkX2luZGV4ZXMpIGRlbHRhcy5zZXQoa2V5LCBNYXRoLmFicyhpIC0gb2xkX2luZGV4ZXNba2V5XSkpO1xuXHR9XG5cdGNvbnN0IHdpbGxfbW92ZSA9IG5ldyBTZXQoKTtcblx0Y29uc3QgZGlkX21vdmUgPSBuZXcgU2V0KCk7XG5cdC8qKiBAcmV0dXJucyB7dm9pZH0gKi9cblx0ZnVuY3Rpb24gaW5zZXJ0KGJsb2NrKSB7XG5cdFx0dHJhbnNpdGlvbl9pbihibG9jaywgMSk7XG5cdFx0YmxvY2subShub2RlLCBuZXh0KTtcblx0XHRsb29rdXAuc2V0KGJsb2NrLmtleSwgYmxvY2spO1xuXHRcdG5leHQgPSBibG9jay5maXJzdDtcblx0XHRuLS07XG5cdH1cblx0d2hpbGUgKG8gJiYgbikge1xuXHRcdGNvbnN0IG5ld19ibG9jayA9IG5ld19ibG9ja3NbbiAtIDFdO1xuXHRcdGNvbnN0IG9sZF9ibG9jayA9IG9sZF9ibG9ja3NbbyAtIDFdO1xuXHRcdGNvbnN0IG5ld19rZXkgPSBuZXdfYmxvY2sua2V5O1xuXHRcdGNvbnN0IG9sZF9rZXkgPSBvbGRfYmxvY2sua2V5O1xuXHRcdGlmIChuZXdfYmxvY2sgPT09IG9sZF9ibG9jaykge1xuXHRcdFx0Ly8gZG8gbm90aGluZ1xuXHRcdFx0bmV4dCA9IG5ld19ibG9jay5maXJzdDtcblx0XHRcdG8tLTtcblx0XHRcdG4tLTtcblx0XHR9IGVsc2UgaWYgKCFuZXdfbG9va3VwLmhhcyhvbGRfa2V5KSkge1xuXHRcdFx0Ly8gcmVtb3ZlIG9sZCBibG9ja1xuXHRcdFx0ZGVzdHJveShvbGRfYmxvY2ssIGxvb2t1cCk7XG5cdFx0XHRvLS07XG5cdFx0fSBlbHNlIGlmICghbG9va3VwLmhhcyhuZXdfa2V5KSB8fCB3aWxsX21vdmUuaGFzKG5ld19rZXkpKSB7XG5cdFx0XHRpbnNlcnQobmV3X2Jsb2NrKTtcblx0XHR9IGVsc2UgaWYgKGRpZF9tb3ZlLmhhcyhvbGRfa2V5KSkge1xuXHRcdFx0by0tO1xuXHRcdH0gZWxzZSBpZiAoZGVsdGFzLmdldChuZXdfa2V5KSA+IGRlbHRhcy5nZXQob2xkX2tleSkpIHtcblx0XHRcdGRpZF9tb3ZlLmFkZChuZXdfa2V5KTtcblx0XHRcdGluc2VydChuZXdfYmxvY2spO1xuXHRcdH0gZWxzZSB7XG5cdFx0XHR3aWxsX21vdmUuYWRkKG9sZF9rZXkpO1xuXHRcdFx0by0tO1xuXHRcdH1cblx0fVxuXHR3aGlsZSAoby0tKSB7XG5cdFx0Y29uc3Qgb2xkX2Jsb2NrID0gb2xkX2Jsb2Nrc1tvXTtcblx0XHRpZiAoIW5ld19sb29rdXAuaGFzKG9sZF9ibG9jay5rZXkpKSBkZXN0cm95KG9sZF9ibG9jaywgbG9va3VwKTtcblx0fVxuXHR3aGlsZSAobikgaW5zZXJ0KG5ld19ibG9ja3NbbiAtIDFdKTtcblx0cnVuX2FsbCh1cGRhdGVzKTtcblx0cmV0dXJuIG5ld19ibG9ja3M7XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZV9lYWNoX2tleXMoY3R4LCBsaXN0LCBnZXRfY29udGV4dCwgZ2V0X2tleSkge1xuXHRjb25zdCBrZXlzID0gbmV3IE1hcCgpO1xuXHRmb3IgKGxldCBpID0gMDsgaSA8IGxpc3QubGVuZ3RoOyBpKyspIHtcblx0XHRjb25zdCBrZXkgPSBnZXRfa2V5KGdldF9jb250ZXh0KGN0eCwgbGlzdCwgaSkpO1xuXHRcdGlmIChrZXlzLmhhcyhrZXkpKSB7XG5cdFx0XHRsZXQgdmFsdWUgPSAnJztcblx0XHRcdHRyeSB7XG5cdFx0XHRcdHZhbHVlID0gYHdpdGggdmFsdWUgJyR7U3RyaW5nKGtleSl9JyBgO1xuXHRcdFx0fSBjYXRjaCAoZSkge1xuXHRcdFx0XHQvLyBjYW4ndCBzdHJpbmdpZnlcblx0XHRcdH1cblx0XHRcdHRocm93IG5ldyBFcnJvcihcblx0XHRcdFx0YENhbm5vdCBoYXZlIGR1cGxpY2F0ZSBrZXlzIGluIGEga2V5ZWQgZWFjaDogS2V5cyBhdCBpbmRleCAke2tleXMuZ2V0KFxuXHRcdFx0XHRcdGtleVxuXHRcdFx0XHQpfSBhbmQgJHtpfSAke3ZhbHVlfWFyZSBkdXBsaWNhdGVzYFxuXHRcdFx0KTtcblx0XHR9XG5cdFx0a2V5cy5zZXQoa2V5LCBpKTtcblx0fVxufVxuIiwgImNvbnN0IF9ib29sZWFuX2F0dHJpYnV0ZXMgPSAvKiogQHR5cGUge2NvbnN0fSAqLyAoW1xuXHQnYWxsb3dmdWxsc2NyZWVuJyxcblx0J2FsbG93cGF5bWVudHJlcXVlc3QnLFxuXHQnYXN5bmMnLFxuXHQnYXV0b2ZvY3VzJyxcblx0J2F1dG9wbGF5Jyxcblx0J2NoZWNrZWQnLFxuXHQnY29udHJvbHMnLFxuXHQnZGVmYXVsdCcsXG5cdCdkZWZlcicsXG5cdCdkaXNhYmxlZCcsXG5cdCdmb3Jtbm92YWxpZGF0ZScsXG5cdCdoaWRkZW4nLFxuXHQnaW5lcnQnLFxuXHQnaXNtYXAnLFxuXHQnbG9vcCcsXG5cdCdtdWx0aXBsZScsXG5cdCdtdXRlZCcsXG5cdCdub21vZHVsZScsXG5cdCdub3ZhbGlkYXRlJyxcblx0J29wZW4nLFxuXHQncGxheXNpbmxpbmUnLFxuXHQncmVhZG9ubHknLFxuXHQncmVxdWlyZWQnLFxuXHQncmV2ZXJzZWQnLFxuXHQnc2VsZWN0ZWQnXG5dKTtcblxuLyoqXG4gKiBMaXN0IG9mIEhUTUwgYm9vbGVhbiBhdHRyaWJ1dGVzIChlLmcuIGA8aW5wdXQgZGlzYWJsZWQ+YCkuXG4gKiBTb3VyY2U6IGh0dHBzOi8vaHRtbC5zcGVjLndoYXR3Zy5vcmcvbXVsdGlwYWdlL2luZGljZXMuaHRtbFxuICpcbiAqIEB0eXBlIHtTZXQ8c3RyaW5nPn1cbiAqL1xuZXhwb3J0IGNvbnN0IGJvb2xlYW5fYXR0cmlidXRlcyA9IG5ldyBTZXQoWy4uLl9ib29sZWFuX2F0dHJpYnV0ZXNdKTtcblxuLyoqIEB0eXBlZGVmIHt0eXBlb2YgX2Jvb2xlYW5fYXR0cmlidXRlc1tudW1iZXJdfSBCb29sZWFuQXR0cmlidXRlcyAqL1xuIiwgImltcG9ydCB7XG5cdGFkZF9yZW5kZXJfY2FsbGJhY2ssXG5cdGZsdXNoLFxuXHRmbHVzaF9yZW5kZXJfY2FsbGJhY2tzLFxuXHRzY2hlZHVsZV91cGRhdGUsXG5cdGRpcnR5X2NvbXBvbmVudHNcbn0gZnJvbSAnLi9zY2hlZHVsZXIuanMnO1xuaW1wb3J0IHsgY3VycmVudF9jb21wb25lbnQsIHNldF9jdXJyZW50X2NvbXBvbmVudCB9IGZyb20gJy4vbGlmZWN5Y2xlLmpzJztcbmltcG9ydCB7IGJsYW5rX29iamVjdCwgaXNfZW1wdHksIGlzX2Z1bmN0aW9uLCBydW4sIHJ1bl9hbGwsIG5vb3AgfSBmcm9tICcuL3V0aWxzLmpzJztcbmltcG9ydCB7XG5cdGNoaWxkcmVuLFxuXHRkZXRhY2gsXG5cdHN0YXJ0X2h5ZHJhdGluZyxcblx0ZW5kX2h5ZHJhdGluZyxcblx0Z2V0X2N1c3RvbV9lbGVtZW50c19zbG90cyxcblx0aW5zZXJ0LFxuXHRlbGVtZW50LFxuXHRhdHRyXG59IGZyb20gJy4vZG9tLmpzJztcbmltcG9ydCB7IHRyYW5zaXRpb25faW4gfSBmcm9tICcuL3RyYW5zaXRpb25zLmpzJztcblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbmQoY29tcG9uZW50LCBuYW1lLCBjYWxsYmFjaykge1xuXHRjb25zdCBpbmRleCA9IGNvbXBvbmVudC4kJC5wcm9wc1tuYW1lXTtcblx0aWYgKGluZGV4ICE9PSB1bmRlZmluZWQpIHtcblx0XHRjb21wb25lbnQuJCQuYm91bmRbaW5kZXhdID0gY2FsbGJhY2s7XG5cdFx0Y2FsbGJhY2soY29tcG9uZW50LiQkLmN0eFtpbmRleF0pO1xuXHR9XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVfY29tcG9uZW50KGJsb2NrKSB7XG5cdGJsb2NrICYmIGJsb2NrLmMoKTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNsYWltX2NvbXBvbmVudChibG9jaywgcGFyZW50X25vZGVzKSB7XG5cdGJsb2NrICYmIGJsb2NrLmwocGFyZW50X25vZGVzKTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIG1vdW50X2NvbXBvbmVudChjb21wb25lbnQsIHRhcmdldCwgYW5jaG9yKSB7XG5cdGNvbnN0IHsgZnJhZ21lbnQsIGFmdGVyX3VwZGF0ZSB9ID0gY29tcG9uZW50LiQkO1xuXHRmcmFnbWVudCAmJiBmcmFnbWVudC5tKHRhcmdldCwgYW5jaG9yKTtcblx0Ly8gb25Nb3VudCBoYXBwZW5zIGJlZm9yZSB0aGUgaW5pdGlhbCBhZnRlclVwZGF0ZVxuXHRhZGRfcmVuZGVyX2NhbGxiYWNrKCgpID0+IHtcblx0XHRjb25zdCBuZXdfb25fZGVzdHJveSA9IGNvbXBvbmVudC4kJC5vbl9tb3VudC5tYXAocnVuKS5maWx0ZXIoaXNfZnVuY3Rpb24pO1xuXHRcdC8vIGlmIHRoZSBjb21wb25lbnQgd2FzIGRlc3Ryb3llZCBpbW1lZGlhdGVseVxuXHRcdC8vIGl0IHdpbGwgdXBkYXRlIHRoZSBgJCQub25fZGVzdHJveWAgcmVmZXJlbmNlIHRvIGBudWxsYC5cblx0XHQvLyB0aGUgZGVzdHJ1Y3R1cmVkIG9uX2Rlc3Ryb3kgbWF5IHN0aWxsIHJlZmVyZW5jZSB0byB0aGUgb2xkIGFycmF5XG5cdFx0aWYgKGNvbXBvbmVudC4kJC5vbl9kZXN0cm95KSB7XG5cdFx0XHRjb21wb25lbnQuJCQub25fZGVzdHJveS5wdXNoKC4uLm5ld19vbl9kZXN0cm95KTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Ly8gRWRnZSBjYXNlIC0gY29tcG9uZW50IHdhcyBkZXN0cm95ZWQgaW1tZWRpYXRlbHksXG5cdFx0XHQvLyBtb3N0IGxpa2VseSBhcyBhIHJlc3VsdCBvZiBhIGJpbmRpbmcgaW5pdGlhbGlzaW5nXG5cdFx0XHRydW5fYWxsKG5ld19vbl9kZXN0cm95KTtcblx0XHR9XG5cdFx0Y29tcG9uZW50LiQkLm9uX21vdW50ID0gW107XG5cdH0pO1xuXHRhZnRlcl91cGRhdGUuZm9yRWFjaChhZGRfcmVuZGVyX2NhbGxiYWNrKTtcbn1cblxuLyoqIEByZXR1cm5zIHt2b2lkfSAqL1xuZXhwb3J0IGZ1bmN0aW9uIGRlc3Ryb3lfY29tcG9uZW50KGNvbXBvbmVudCwgZGV0YWNoaW5nKSB7XG5cdGNvbnN0ICQkID0gY29tcG9uZW50LiQkO1xuXHRpZiAoJCQuZnJhZ21lbnQgIT09IG51bGwpIHtcblx0XHRmbHVzaF9yZW5kZXJfY2FsbGJhY2tzKCQkLmFmdGVyX3VwZGF0ZSk7XG5cdFx0cnVuX2FsbCgkJC5vbl9kZXN0cm95KTtcblx0XHQkJC5mcmFnbWVudCAmJiAkJC5mcmFnbWVudC5kKGRldGFjaGluZyk7XG5cdFx0Ly8gVE9ETyBudWxsIG91dCBvdGhlciByZWZzLCBpbmNsdWRpbmcgY29tcG9uZW50LiQkIChidXQgbmVlZCB0b1xuXHRcdC8vIHByZXNlcnZlIGZpbmFsIHN0YXRlPylcblx0XHQkJC5vbl9kZXN0cm95ID0gJCQuZnJhZ21lbnQgPSBudWxsO1xuXHRcdCQkLmN0eCA9IFtdO1xuXHR9XG59XG5cbi8qKiBAcmV0dXJucyB7dm9pZH0gKi9cbmZ1bmN0aW9uIG1ha2VfZGlydHkoY29tcG9uZW50LCBpKSB7XG5cdGlmIChjb21wb25lbnQuJCQuZGlydHlbMF0gPT09IC0xKSB7XG5cdFx0ZGlydHlfY29tcG9uZW50cy5wdXNoKGNvbXBvbmVudCk7XG5cdFx0c2NoZWR1bGVfdXBkYXRlKCk7XG5cdFx0Y29tcG9uZW50LiQkLmRpcnR5LmZpbGwoMCk7XG5cdH1cblx0Y29tcG9uZW50LiQkLmRpcnR5WyhpIC8gMzEpIHwgMF0gfD0gMSA8PCBpICUgMzE7XG59XG5cbi8vIFRPRE86IERvY3VtZW50IHRoZSBvdGhlciBwYXJhbXNcbi8qKlxuICogQHBhcmFtIHtTdmVsdGVDb21wb25lbnR9IGNvbXBvbmVudFxuICogQHBhcmFtIHtpbXBvcnQoJy4vcHVibGljLmpzJykuQ29tcG9uZW50Q29uc3RydWN0b3JPcHRpb25zfSBvcHRpb25zXG4gKlxuICogQHBhcmFtIHtpbXBvcnQoJy4vdXRpbHMuanMnKVsnbm90X2VxdWFsJ119IG5vdF9lcXVhbCBVc2VkIHRvIGNvbXBhcmUgcHJvcHMgYW5kIHN0YXRlIHZhbHVlcy5cbiAqIEBwYXJhbSB7KHRhcmdldDogRWxlbWVudCB8IFNoYWRvd1Jvb3QpID0+IHZvaWR9IFthcHBlbmRfc3R5bGVzXSBGdW5jdGlvbiB0aGF0IGFwcGVuZHMgc3R5bGVzIHRvIHRoZSBET00gd2hlbiB0aGUgY29tcG9uZW50IGlzIGZpcnN0IGluaXRpYWxpc2VkLlxuICogVGhpcyB3aWxsIGJlIHRoZSBgYWRkX2Nzc2AgZnVuY3Rpb24gZnJvbSB0aGUgY29tcGlsZWQgY29tcG9uZW50LlxuICpcbiAqIEByZXR1cm5zIHt2b2lkfVxuICovXG5leHBvcnQgZnVuY3Rpb24gaW5pdChcblx0Y29tcG9uZW50LFxuXHRvcHRpb25zLFxuXHRpbnN0YW5jZSxcblx0Y3JlYXRlX2ZyYWdtZW50LFxuXHRub3RfZXF1YWwsXG5cdHByb3BzLFxuXHRhcHBlbmRfc3R5bGVzID0gbnVsbCxcblx0ZGlydHkgPSBbLTFdXG4pIHtcblx0Y29uc3QgcGFyZW50X2NvbXBvbmVudCA9IGN1cnJlbnRfY29tcG9uZW50O1xuXHRzZXRfY3VycmVudF9jb21wb25lbnQoY29tcG9uZW50KTtcblx0LyoqIEB0eXBlIHtpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLlQkJH0gKi9cblx0Y29uc3QgJCQgPSAoY29tcG9uZW50LiQkID0ge1xuXHRcdGZyYWdtZW50OiBudWxsLFxuXHRcdGN0eDogW10sXG5cdFx0Ly8gc3RhdGVcblx0XHRwcm9wcyxcblx0XHR1cGRhdGU6IG5vb3AsXG5cdFx0bm90X2VxdWFsLFxuXHRcdGJvdW5kOiBibGFua19vYmplY3QoKSxcblx0XHQvLyBsaWZlY3ljbGVcblx0XHRvbl9tb3VudDogW10sXG5cdFx0b25fZGVzdHJveTogW10sXG5cdFx0b25fZGlzY29ubmVjdDogW10sXG5cdFx0YmVmb3JlX3VwZGF0ZTogW10sXG5cdFx0YWZ0ZXJfdXBkYXRlOiBbXSxcblx0XHRjb250ZXh0OiBuZXcgTWFwKG9wdGlvbnMuY29udGV4dCB8fCAocGFyZW50X2NvbXBvbmVudCA/IHBhcmVudF9jb21wb25lbnQuJCQuY29udGV4dCA6IFtdKSksXG5cdFx0Ly8gZXZlcnl0aGluZyBlbHNlXG5cdFx0Y2FsbGJhY2tzOiBibGFua19vYmplY3QoKSxcblx0XHRkaXJ0eSxcblx0XHRza2lwX2JvdW5kOiBmYWxzZSxcblx0XHRyb290OiBvcHRpb25zLnRhcmdldCB8fCBwYXJlbnRfY29tcG9uZW50LiQkLnJvb3Rcblx0fSk7XG5cdGFwcGVuZF9zdHlsZXMgJiYgYXBwZW5kX3N0eWxlcygkJC5yb290KTtcblx0bGV0IHJlYWR5ID0gZmFsc2U7XG5cdCQkLmN0eCA9IGluc3RhbmNlXG5cdFx0PyBpbnN0YW5jZShjb21wb25lbnQsIG9wdGlvbnMucHJvcHMgfHwge30sIChpLCByZXQsIC4uLnJlc3QpID0+IHtcblx0XHRcdFx0Y29uc3QgdmFsdWUgPSByZXN0Lmxlbmd0aCA/IHJlc3RbMF0gOiByZXQ7XG5cdFx0XHRcdGlmICgkJC5jdHggJiYgbm90X2VxdWFsKCQkLmN0eFtpXSwgKCQkLmN0eFtpXSA9IHZhbHVlKSkpIHtcblx0XHRcdFx0XHRpZiAoISQkLnNraXBfYm91bmQgJiYgJCQuYm91bmRbaV0pICQkLmJvdW5kW2ldKHZhbHVlKTtcblx0XHRcdFx0XHRpZiAocmVhZHkpIG1ha2VfZGlydHkoY29tcG9uZW50LCBpKTtcblx0XHRcdFx0fVxuXHRcdFx0XHRyZXR1cm4gcmV0O1xuXHRcdCAgfSlcblx0XHQ6IFtdO1xuXHQkJC51cGRhdGUoKTtcblx0cmVhZHkgPSB0cnVlO1xuXHRydW5fYWxsKCQkLmJlZm9yZV91cGRhdGUpO1xuXHQvLyBgZmFsc2VgIGFzIGEgc3BlY2lhbCBjYXNlIG9mIG5vIERPTSBjb21wb25lbnRcblx0JCQuZnJhZ21lbnQgPSBjcmVhdGVfZnJhZ21lbnQgPyBjcmVhdGVfZnJhZ21lbnQoJCQuY3R4KSA6IGZhbHNlO1xuXHRpZiAob3B0aW9ucy50YXJnZXQpIHtcblx0XHRpZiAob3B0aW9ucy5oeWRyYXRlKSB7XG5cdFx0XHRzdGFydF9oeWRyYXRpbmcoKTtcblx0XHRcdC8vIFRPRE86IHdoYXQgaXMgdGhlIGNvcnJlY3QgdHlwZSBoZXJlP1xuXHRcdFx0Ly8gQHRzLWV4cGVjdC1lcnJvclxuXHRcdFx0Y29uc3Qgbm9kZXMgPSBjaGlsZHJlbihvcHRpb25zLnRhcmdldCk7XG5cdFx0XHQkJC5mcmFnbWVudCAmJiAkJC5mcmFnbWVudC5sKG5vZGVzKTtcblx0XHRcdG5vZGVzLmZvckVhY2goZGV0YWNoKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0Ly8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIEB0eXBlc2NyaXB0LWVzbGludC9uby1ub24tbnVsbC1hc3NlcnRpb25cblx0XHRcdCQkLmZyYWdtZW50ICYmICQkLmZyYWdtZW50LmMoKTtcblx0XHR9XG5cdFx0aWYgKG9wdGlvbnMuaW50cm8pIHRyYW5zaXRpb25faW4oY29tcG9uZW50LiQkLmZyYWdtZW50KTtcblx0XHRtb3VudF9jb21wb25lbnQoY29tcG9uZW50LCBvcHRpb25zLnRhcmdldCwgb3B0aW9ucy5hbmNob3IpO1xuXHRcdGVuZF9oeWRyYXRpbmcoKTtcblx0XHRmbHVzaCgpO1xuXHR9XG5cdHNldF9jdXJyZW50X2NvbXBvbmVudChwYXJlbnRfY29tcG9uZW50KTtcbn1cblxuZXhwb3J0IGxldCBTdmVsdGVFbGVtZW50O1xuXG5pZiAodHlwZW9mIEhUTUxFbGVtZW50ID09PSAnZnVuY3Rpb24nKSB7XG5cdFN2ZWx0ZUVsZW1lbnQgPSBjbGFzcyBleHRlbmRzIEhUTUxFbGVtZW50IHtcblx0XHQvKiogVGhlIFN2ZWx0ZSBjb21wb25lbnQgY29uc3RydWN0b3IgKi9cblx0XHQkJGN0b3I7XG5cdFx0LyoqIFNsb3RzICovXG5cdFx0JCRzO1xuXHRcdC8qKiBUaGUgU3ZlbHRlIGNvbXBvbmVudCBpbnN0YW5jZSAqL1xuXHRcdCQkYztcblx0XHQvKiogV2hldGhlciBvciBub3QgdGhlIGN1c3RvbSBlbGVtZW50IGlzIGNvbm5lY3RlZCAqL1xuXHRcdCQkY24gPSBmYWxzZTtcblx0XHQvKiogQ29tcG9uZW50IHByb3BzIGRhdGEgKi9cblx0XHQkJGQgPSB7fTtcblx0XHQvKiogYHRydWVgIGlmIGN1cnJlbnRseSBpbiB0aGUgcHJvY2VzcyBvZiByZWZsZWN0aW5nIGNvbXBvbmVudCBwcm9wcyBiYWNrIHRvIGF0dHJpYnV0ZXMgKi9cblx0XHQkJHIgPSBmYWxzZTtcblx0XHQvKiogQHR5cGUge1JlY29yZDxzdHJpbmcsIEN1c3RvbUVsZW1lbnRQcm9wRGVmaW5pdGlvbj59IFByb3BzIGRlZmluaXRpb24gKG5hbWUsIHJlZmxlY3RlZCwgdHlwZSBldGMpICovXG5cdFx0JCRwX2QgPSB7fTtcblx0XHQvKiogQHR5cGUge1JlY29yZDxzdHJpbmcsIEZ1bmN0aW9uW10+fSBFdmVudCBsaXN0ZW5lcnMgKi9cblx0XHQkJGwgPSB7fTtcblx0XHQvKiogQHR5cGUge01hcDxGdW5jdGlvbiwgRnVuY3Rpb24+fSBFdmVudCBsaXN0ZW5lciB1bnN1YnNjcmliZSBmdW5jdGlvbnMgKi9cblx0XHQkJGxfdSA9IG5ldyBNYXAoKTtcblxuXHRcdGNvbnN0cnVjdG9yKCQkY29tcG9uZW50Q3RvciwgJCRzbG90cywgdXNlX3NoYWRvd19kb20pIHtcblx0XHRcdHN1cGVyKCk7XG5cdFx0XHR0aGlzLiQkY3RvciA9ICQkY29tcG9uZW50Q3Rvcjtcblx0XHRcdHRoaXMuJCRzID0gJCRzbG90cztcblx0XHRcdGlmICh1c2Vfc2hhZG93X2RvbSkge1xuXHRcdFx0XHR0aGlzLmF0dGFjaFNoYWRvdyh7IG1vZGU6ICdvcGVuJyB9KTtcblx0XHRcdH1cblx0XHR9XG5cblx0XHRhZGRFdmVudExpc3RlbmVyKHR5cGUsIGxpc3RlbmVyLCBvcHRpb25zKSB7XG5cdFx0XHQvLyBXZSBjYW4ndCBkZXRlcm1pbmUgdXBmcm9udCBpZiB0aGUgZXZlbnQgaXMgYSBjdXN0b20gZXZlbnQgb3Igbm90LCBzbyB3ZSBoYXZlIHRvXG5cdFx0XHQvLyBsaXN0ZW4gdG8gYm90aC4gSWYgc29tZW9uZSB1c2VzIGEgY3VzdG9tIGV2ZW50IHdpdGggdGhlIHNhbWUgbmFtZSBhcyBhIHJlZ3VsYXJcblx0XHRcdC8vIGJyb3dzZXIgZXZlbnQsIHRoaXMgZmlyZXMgdHdpY2UgLSB3ZSBjYW4ndCBhdm9pZCB0aGF0LlxuXHRcdFx0dGhpcy4kJGxbdHlwZV0gPSB0aGlzLiQkbFt0eXBlXSB8fCBbXTtcblx0XHRcdHRoaXMuJCRsW3R5cGVdLnB1c2gobGlzdGVuZXIpO1xuXHRcdFx0aWYgKHRoaXMuJCRjKSB7XG5cdFx0XHRcdGNvbnN0IHVuc3ViID0gdGhpcy4kJGMuJG9uKHR5cGUsIGxpc3RlbmVyKTtcblx0XHRcdFx0dGhpcy4kJGxfdS5zZXQobGlzdGVuZXIsIHVuc3ViKTtcblx0XHRcdH1cblx0XHRcdHN1cGVyLmFkZEV2ZW50TGlzdGVuZXIodHlwZSwgbGlzdGVuZXIsIG9wdGlvbnMpO1xuXHRcdH1cblxuXHRcdHJlbW92ZUV2ZW50TGlzdGVuZXIodHlwZSwgbGlzdGVuZXIsIG9wdGlvbnMpIHtcblx0XHRcdHN1cGVyLnJlbW92ZUV2ZW50TGlzdGVuZXIodHlwZSwgbGlzdGVuZXIsIG9wdGlvbnMpO1xuXHRcdFx0aWYgKHRoaXMuJCRjKSB7XG5cdFx0XHRcdGNvbnN0IHVuc3ViID0gdGhpcy4kJGxfdS5nZXQobGlzdGVuZXIpO1xuXHRcdFx0XHRpZiAodW5zdWIpIHtcblx0XHRcdFx0XHR1bnN1YigpO1xuXHRcdFx0XHRcdHRoaXMuJCRsX3UuZGVsZXRlKGxpc3RlbmVyKTtcblx0XHRcdFx0fVxuXHRcdFx0fVxuXHRcdH1cblxuXHRcdGFzeW5jIGNvbm5lY3RlZENhbGxiYWNrKCkge1xuXHRcdFx0dGhpcy4kJGNuID0gdHJ1ZTtcblx0XHRcdGlmICghdGhpcy4kJGMpIHtcblx0XHRcdFx0Ly8gV2Ugd2FpdCBvbmUgdGljayB0byBsZXQgcG9zc2libGUgY2hpbGQgc2xvdCBlbGVtZW50cyBiZSBjcmVhdGVkL21vdW50ZWRcblx0XHRcdFx0YXdhaXQgUHJvbWlzZS5yZXNvbHZlKCk7XG5cdFx0XHRcdGlmICghdGhpcy4kJGNuKSB7XG5cdFx0XHRcdFx0cmV0dXJuO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGZ1bmN0aW9uIGNyZWF0ZV9zbG90KG5hbWUpIHtcblx0XHRcdFx0XHRyZXR1cm4gKCkgPT4ge1xuXHRcdFx0XHRcdFx0bGV0IG5vZGU7XG5cdFx0XHRcdFx0XHRjb25zdCBvYmogPSB7XG5cdFx0XHRcdFx0XHRcdGM6IGZ1bmN0aW9uIGNyZWF0ZSgpIHtcblx0XHRcdFx0XHRcdFx0XHRub2RlID0gZWxlbWVudCgnc2xvdCcpO1xuXHRcdFx0XHRcdFx0XHRcdGlmIChuYW1lICE9PSAnZGVmYXVsdCcpIHtcblx0XHRcdFx0XHRcdFx0XHRcdGF0dHIobm9kZSwgJ25hbWUnLCBuYW1lKTtcblx0XHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHRcdH0sXG5cdFx0XHRcdFx0XHRcdC8qKlxuXHRcdFx0XHRcdFx0XHQgKiBAcGFyYW0ge0hUTUxFbGVtZW50fSB0YXJnZXRcblx0XHRcdFx0XHRcdFx0ICogQHBhcmFtIHtIVE1MRWxlbWVudH0gW2FuY2hvcl1cblx0XHRcdFx0XHRcdFx0ICovXG5cdFx0XHRcdFx0XHRcdG06IGZ1bmN0aW9uIG1vdW50KHRhcmdldCwgYW5jaG9yKSB7XG5cdFx0XHRcdFx0XHRcdFx0aW5zZXJ0KHRhcmdldCwgbm9kZSwgYW5jaG9yKTtcblx0XHRcdFx0XHRcdFx0fSxcblx0XHRcdFx0XHRcdFx0ZDogZnVuY3Rpb24gZGVzdHJveShkZXRhY2hpbmcpIHtcblx0XHRcdFx0XHRcdFx0XHRpZiAoZGV0YWNoaW5nKSB7XG5cdFx0XHRcdFx0XHRcdFx0XHRkZXRhY2gobm9kZSk7XG5cdFx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0XHR9O1xuXHRcdFx0XHRcdFx0cmV0dXJuIG9iajtcblx0XHRcdFx0XHR9O1xuXHRcdFx0XHR9XG5cdFx0XHRcdGNvbnN0ICQkc2xvdHMgPSB7fTtcblx0XHRcdFx0Y29uc3QgZXhpc3Rpbmdfc2xvdHMgPSBnZXRfY3VzdG9tX2VsZW1lbnRzX3Nsb3RzKHRoaXMpO1xuXHRcdFx0XHRmb3IgKGNvbnN0IG5hbWUgb2YgdGhpcy4kJHMpIHtcblx0XHRcdFx0XHRpZiAobmFtZSBpbiBleGlzdGluZ19zbG90cykge1xuXHRcdFx0XHRcdFx0JCRzbG90c1tuYW1lXSA9IFtjcmVhdGVfc2xvdChuYW1lKV07XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdGZvciAoY29uc3QgYXR0cmlidXRlIG9mIHRoaXMuYXR0cmlidXRlcykge1xuXHRcdFx0XHRcdC8vIHRoaXMuJCRkYXRhIHRha2VzIHByZWNlZGVuY2Ugb3ZlciB0aGlzLmF0dHJpYnV0ZXNcblx0XHRcdFx0XHRjb25zdCBuYW1lID0gdGhpcy4kJGdfcChhdHRyaWJ1dGUubmFtZSk7XG5cdFx0XHRcdFx0aWYgKCEobmFtZSBpbiB0aGlzLiQkZCkpIHtcblx0XHRcdFx0XHRcdHRoaXMuJCRkW25hbWVdID0gZ2V0X2N1c3RvbV9lbGVtZW50X3ZhbHVlKG5hbWUsIGF0dHJpYnV0ZS52YWx1ZSwgdGhpcy4kJHBfZCwgJ3RvUHJvcCcpO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0fVxuXHRcdFx0XHR0aGlzLiQkYyA9IG5ldyB0aGlzLiQkY3Rvcih7XG5cdFx0XHRcdFx0dGFyZ2V0OiB0aGlzLnNoYWRvd1Jvb3QgfHwgdGhpcyxcblx0XHRcdFx0XHRwcm9wczoge1xuXHRcdFx0XHRcdFx0Li4udGhpcy4kJGQsXG5cdFx0XHRcdFx0XHQkJHNsb3RzLFxuXHRcdFx0XHRcdFx0JCRzY29wZToge1xuXHRcdFx0XHRcdFx0XHRjdHg6IFtdXG5cdFx0XHRcdFx0XHR9XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9KTtcblxuXHRcdFx0XHQvLyBSZWZsZWN0IGNvbXBvbmVudCBwcm9wcyBhcyBhdHRyaWJ1dGVzXG5cdFx0XHRcdGNvbnN0IHJlZmxlY3RfYXR0cmlidXRlcyA9ICgpID0+IHtcblx0XHRcdFx0XHR0aGlzLiQkciA9IHRydWU7XG5cdFx0XHRcdFx0Zm9yIChjb25zdCBrZXkgaW4gdGhpcy4kJHBfZCkge1xuXHRcdFx0XHRcdFx0dGhpcy4kJGRba2V5XSA9IHRoaXMuJCRjLiQkLmN0eFt0aGlzLiQkYy4kJC5wcm9wc1trZXldXTtcblx0XHRcdFx0XHRcdGlmICh0aGlzLiQkcF9kW2tleV0ucmVmbGVjdCkge1xuXHRcdFx0XHRcdFx0XHRjb25zdCBhdHRyaWJ1dGVfdmFsdWUgPSBnZXRfY3VzdG9tX2VsZW1lbnRfdmFsdWUoXG5cdFx0XHRcdFx0XHRcdFx0a2V5LFxuXHRcdFx0XHRcdFx0XHRcdHRoaXMuJCRkW2tleV0sXG5cdFx0XHRcdFx0XHRcdFx0dGhpcy4kJHBfZCxcblx0XHRcdFx0XHRcdFx0XHQndG9BdHRyaWJ1dGUnXG5cdFx0XHRcdFx0XHRcdCk7XG5cdFx0XHRcdFx0XHRcdGlmIChhdHRyaWJ1dGVfdmFsdWUgPT0gbnVsbCkge1xuXHRcdFx0XHRcdFx0XHRcdHRoaXMucmVtb3ZlQXR0cmlidXRlKHRoaXMuJCRwX2Rba2V5XS5hdHRyaWJ1dGUgfHwga2V5KTtcblx0XHRcdFx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHRcdFx0XHR0aGlzLnNldEF0dHJpYnV0ZSh0aGlzLiQkcF9kW2tleV0uYXR0cmlidXRlIHx8IGtleSwgYXR0cmlidXRlX3ZhbHVlKTtcblx0XHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdFx0fVxuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHR0aGlzLiQkciA9IGZhbHNlO1xuXHRcdFx0XHR9O1xuXHRcdFx0XHR0aGlzLiQkYy4kJC5hZnRlcl91cGRhdGUucHVzaChyZWZsZWN0X2F0dHJpYnV0ZXMpO1xuXHRcdFx0XHRyZWZsZWN0X2F0dHJpYnV0ZXMoKTsgLy8gb25jZSBpbml0aWFsbHkgYmVjYXVzZSBhZnRlcl91cGRhdGUgaXMgYWRkZWQgdG9vIGxhdGUgZm9yIGZpcnN0IHJlbmRlclxuXG5cdFx0XHRcdGZvciAoY29uc3QgdHlwZSBpbiB0aGlzLiQkbCkge1xuXHRcdFx0XHRcdGZvciAoY29uc3QgbGlzdGVuZXIgb2YgdGhpcy4kJGxbdHlwZV0pIHtcblx0XHRcdFx0XHRcdGNvbnN0IHVuc3ViID0gdGhpcy4kJGMuJG9uKHR5cGUsIGxpc3RlbmVyKTtcblx0XHRcdFx0XHRcdHRoaXMuJCRsX3Uuc2V0KGxpc3RlbmVyLCB1bnN1Yik7XG5cdFx0XHRcdFx0fVxuXHRcdFx0XHR9XG5cdFx0XHRcdHRoaXMuJCRsID0ge307XG5cdFx0XHR9XG5cdFx0fVxuXG5cdFx0Ly8gV2UgZG9uJ3QgbmVlZCB0aGlzIHdoZW4gd29ya2luZyB3aXRoaW4gU3ZlbHRlIGNvZGUsIGJ1dCBmb3IgY29tcGF0aWJpbGl0eSBvZiBwZW9wbGUgdXNpbmcgdGhpcyBvdXRzaWRlIG9mIFN2ZWx0ZVxuXHRcdC8vIGFuZCBzZXR0aW5nIGF0dHJpYnV0ZXMgdGhyb3VnaCBzZXRBdHRyaWJ1dGUgZXRjLCB0aGlzIGlzIGhlbHBmdWxcblx0XHRhdHRyaWJ1dGVDaGFuZ2VkQ2FsbGJhY2soYXR0ciwgX29sZFZhbHVlLCBuZXdWYWx1ZSkge1xuXHRcdFx0aWYgKHRoaXMuJCRyKSByZXR1cm47XG5cdFx0XHRhdHRyID0gdGhpcy4kJGdfcChhdHRyKTtcblx0XHRcdHRoaXMuJCRkW2F0dHJdID0gZ2V0X2N1c3RvbV9lbGVtZW50X3ZhbHVlKGF0dHIsIG5ld1ZhbHVlLCB0aGlzLiQkcF9kLCAndG9Qcm9wJyk7XG5cdFx0XHR0aGlzLiQkYz8uJHNldCh7IFthdHRyXTogdGhpcy4kJGRbYXR0cl0gfSk7XG5cdFx0fVxuXG5cdFx0ZGlzY29ubmVjdGVkQ2FsbGJhY2soKSB7XG5cdFx0XHR0aGlzLiQkY24gPSBmYWxzZTtcblx0XHRcdC8vIEluIGEgbWljcm90YXNrLCBiZWNhdXNlIHRoaXMgY291bGQgYmUgYSBtb3ZlIHdpdGhpbiB0aGUgRE9NXG5cdFx0XHRQcm9taXNlLnJlc29sdmUoKS50aGVuKCgpID0+IHtcblx0XHRcdFx0aWYgKCF0aGlzLiQkY24pIHtcblx0XHRcdFx0XHR0aGlzLiQkYy4kZGVzdHJveSgpO1xuXHRcdFx0XHRcdHRoaXMuJCRjID0gdW5kZWZpbmVkO1xuXHRcdFx0XHR9XG5cdFx0XHR9KTtcblx0XHR9XG5cblx0XHQkJGdfcChhdHRyaWJ1dGVfbmFtZSkge1xuXHRcdFx0cmV0dXJuIChcblx0XHRcdFx0T2JqZWN0LmtleXModGhpcy4kJHBfZCkuZmluZChcblx0XHRcdFx0XHQoa2V5KSA9PlxuXHRcdFx0XHRcdFx0dGhpcy4kJHBfZFtrZXldLmF0dHJpYnV0ZSA9PT0gYXR0cmlidXRlX25hbWUgfHxcblx0XHRcdFx0XHRcdCghdGhpcy4kJHBfZFtrZXldLmF0dHJpYnV0ZSAmJiBrZXkudG9Mb3dlckNhc2UoKSA9PT0gYXR0cmlidXRlX25hbWUpXG5cdFx0XHRcdCkgfHwgYXR0cmlidXRlX25hbWVcblx0XHRcdCk7XG5cdFx0fVxuXHR9O1xufVxuXG4vKipcbiAqIEBwYXJhbSB7c3RyaW5nfSBwcm9wXG4gKiBAcGFyYW0ge2FueX0gdmFsdWVcbiAqIEBwYXJhbSB7UmVjb3JkPHN0cmluZywgQ3VzdG9tRWxlbWVudFByb3BEZWZpbml0aW9uPn0gcHJvcHNfZGVmaW5pdGlvblxuICogQHBhcmFtIHsndG9BdHRyaWJ1dGUnIHwgJ3RvUHJvcCd9IFt0cmFuc2Zvcm1dXG4gKi9cbmZ1bmN0aW9uIGdldF9jdXN0b21fZWxlbWVudF92YWx1ZShwcm9wLCB2YWx1ZSwgcHJvcHNfZGVmaW5pdGlvbiwgdHJhbnNmb3JtKSB7XG5cdGNvbnN0IHR5cGUgPSBwcm9wc19kZWZpbml0aW9uW3Byb3BdPy50eXBlO1xuXHR2YWx1ZSA9IHR5cGUgPT09ICdCb29sZWFuJyAmJiB0eXBlb2YgdmFsdWUgIT09ICdib29sZWFuJyA/IHZhbHVlICE9IG51bGwgOiB2YWx1ZTtcblx0aWYgKCF0cmFuc2Zvcm0gfHwgIXByb3BzX2RlZmluaXRpb25bcHJvcF0pIHtcblx0XHRyZXR1cm4gdmFsdWU7XG5cdH0gZWxzZSBpZiAodHJhbnNmb3JtID09PSAndG9BdHRyaWJ1dGUnKSB7XG5cdFx0c3dpdGNoICh0eXBlKSB7XG5cdFx0XHRjYXNlICdPYmplY3QnOlxuXHRcdFx0Y2FzZSAnQXJyYXknOlxuXHRcdFx0XHRyZXR1cm4gdmFsdWUgPT0gbnVsbCA/IG51bGwgOiBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG5cdFx0XHRjYXNlICdCb29sZWFuJzpcblx0XHRcdFx0cmV0dXJuIHZhbHVlID8gJycgOiBudWxsO1xuXHRcdFx0Y2FzZSAnTnVtYmVyJzpcblx0XHRcdFx0cmV0dXJuIHZhbHVlID09IG51bGwgPyBudWxsIDogdmFsdWU7XG5cdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHR9IGVsc2Uge1xuXHRcdHN3aXRjaCAodHlwZSkge1xuXHRcdFx0Y2FzZSAnT2JqZWN0Jzpcblx0XHRcdGNhc2UgJ0FycmF5Jzpcblx0XHRcdFx0cmV0dXJuIHZhbHVlICYmIEpTT04ucGFyc2UodmFsdWUpO1xuXHRcdFx0Y2FzZSAnQm9vbGVhbic6XG5cdFx0XHRcdHJldHVybiB2YWx1ZTsgLy8gY29udmVyc2lvbiBhbHJlYWR5IGhhbmRsZWQgYWJvdmVcblx0XHRcdGNhc2UgJ051bWJlcic6XG5cdFx0XHRcdHJldHVybiB2YWx1ZSAhPSBudWxsID8gK3ZhbHVlIDogdmFsdWU7XG5cdFx0XHRkZWZhdWx0OlxuXHRcdFx0XHRyZXR1cm4gdmFsdWU7XG5cdFx0fVxuXHR9XG59XG5cbi8qKlxuICogQGludGVybmFsXG4gKlxuICogVHVybiBhIFN2ZWx0ZSBjb21wb25lbnQgaW50byBhIGN1c3RvbSBlbGVtZW50LlxuICogQHBhcmFtIHtpbXBvcnQoJy4vcHVibGljLmpzJykuQ29tcG9uZW50VHlwZX0gQ29tcG9uZW50ICBBIFN2ZWx0ZSBjb21wb25lbnQgY29uc3RydWN0b3JcbiAqIEBwYXJhbSB7UmVjb3JkPHN0cmluZywgQ3VzdG9tRWxlbWVudFByb3BEZWZpbml0aW9uPn0gcHJvcHNfZGVmaW5pdGlvbiAgVGhlIHByb3BzIHRvIG9ic2VydmVcbiAqIEBwYXJhbSB7c3RyaW5nW119IHNsb3RzICBUaGUgc2xvdHMgdG8gY3JlYXRlXG4gKiBAcGFyYW0ge3N0cmluZ1tdfSBhY2Nlc3NvcnMgIE90aGVyIGFjY2Vzc29ycyBiZXNpZGVzIHRoZSBvbmVzIGZvciBwcm9wcyB0aGUgY29tcG9uZW50IGhhc1xuICogQHBhcmFtIHtib29sZWFufSB1c2Vfc2hhZG93X2RvbSAgV2hldGhlciB0byB1c2Ugc2hhZG93IERPTVxuICogQHBhcmFtIHsoY2U6IG5ldyAoKSA9PiBIVE1MRWxlbWVudCkgPT4gbmV3ICgpID0+IEhUTUxFbGVtZW50fSBbZXh0ZW5kXVxuICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlX2N1c3RvbV9lbGVtZW50KFxuXHRDb21wb25lbnQsXG5cdHByb3BzX2RlZmluaXRpb24sXG5cdHNsb3RzLFxuXHRhY2Nlc3NvcnMsXG5cdHVzZV9zaGFkb3dfZG9tLFxuXHRleHRlbmRcbikge1xuXHRsZXQgQ2xhc3MgPSBjbGFzcyBleHRlbmRzIFN2ZWx0ZUVsZW1lbnQge1xuXHRcdGNvbnN0cnVjdG9yKCkge1xuXHRcdFx0c3VwZXIoQ29tcG9uZW50LCBzbG90cywgdXNlX3NoYWRvd19kb20pO1xuXHRcdFx0dGhpcy4kJHBfZCA9IHByb3BzX2RlZmluaXRpb247XG5cdFx0fVxuXHRcdHN0YXRpYyBnZXQgb2JzZXJ2ZWRBdHRyaWJ1dGVzKCkge1xuXHRcdFx0cmV0dXJuIE9iamVjdC5rZXlzKHByb3BzX2RlZmluaXRpb24pLm1hcCgoa2V5KSA9PlxuXHRcdFx0XHQocHJvcHNfZGVmaW5pdGlvbltrZXldLmF0dHJpYnV0ZSB8fCBrZXkpLnRvTG93ZXJDYXNlKClcblx0XHRcdCk7XG5cdFx0fVxuXHR9O1xuXHRPYmplY3Qua2V5cyhwcm9wc19kZWZpbml0aW9uKS5mb3JFYWNoKChwcm9wKSA9PiB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KENsYXNzLnByb3RvdHlwZSwgcHJvcCwge1xuXHRcdFx0Z2V0KCkge1xuXHRcdFx0XHRyZXR1cm4gdGhpcy4kJGMgJiYgcHJvcCBpbiB0aGlzLiQkYyA/IHRoaXMuJCRjW3Byb3BdIDogdGhpcy4kJGRbcHJvcF07XG5cdFx0XHR9LFxuXHRcdFx0c2V0KHZhbHVlKSB7XG5cdFx0XHRcdHZhbHVlID0gZ2V0X2N1c3RvbV9lbGVtZW50X3ZhbHVlKHByb3AsIHZhbHVlLCBwcm9wc19kZWZpbml0aW9uKTtcblx0XHRcdFx0dGhpcy4kJGRbcHJvcF0gPSB2YWx1ZTtcblx0XHRcdFx0dGhpcy4kJGM/LiRzZXQoeyBbcHJvcF06IHZhbHVlIH0pO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9KTtcblx0YWNjZXNzb3JzLmZvckVhY2goKGFjY2Vzc29yKSA9PiB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KENsYXNzLnByb3RvdHlwZSwgYWNjZXNzb3IsIHtcblx0XHRcdGdldCgpIHtcblx0XHRcdFx0cmV0dXJuIHRoaXMuJCRjPy5bYWNjZXNzb3JdO1xuXHRcdFx0fVxuXHRcdH0pO1xuXHR9KTtcblx0aWYgKGV4dGVuZCkge1xuXHRcdC8vIEB0cy1leHBlY3QtZXJyb3IgLSBhc3NpZ25pbmcgaGVyZSBpcyBmaW5lXG5cdFx0Q2xhc3MgPSBleHRlbmQoQ2xhc3MpO1xuXHR9XG5cdENvbXBvbmVudC5lbGVtZW50ID0gLyoqIEB0eXBlIHthbnl9ICovIChDbGFzcyk7XG5cdHJldHVybiBDbGFzcztcbn1cblxuLyoqXG4gKiBCYXNlIGNsYXNzIGZvciBTdmVsdGUgY29tcG9uZW50cy4gVXNlZCB3aGVuIGRldj1mYWxzZS5cbiAqXG4gKiBAdGVtcGxhdGUge1JlY29yZDxzdHJpbmcsIGFueT59IFtQcm9wcz1hbnldXG4gKiBAdGVtcGxhdGUge1JlY29yZDxzdHJpbmcsIGFueT59IFtFdmVudHM9YW55XVxuICovXG5leHBvcnQgY2xhc3MgU3ZlbHRlQ29tcG9uZW50IHtcblx0LyoqXG5cdCAqICMjIyBQUklWQVRFIEFQSVxuXHQgKlxuXHQgKiBEbyBub3QgdXNlLCBtYXkgY2hhbmdlIGF0IGFueSB0aW1lXG5cdCAqXG5cdCAqIEB0eXBlIHthbnl9XG5cdCAqL1xuXHQkJCA9IHVuZGVmaW5lZDtcblx0LyoqXG5cdCAqICMjIyBQUklWQVRFIEFQSVxuXHQgKlxuXHQgKiBEbyBub3QgdXNlLCBtYXkgY2hhbmdlIGF0IGFueSB0aW1lXG5cdCAqXG5cdCAqIEB0eXBlIHthbnl9XG5cdCAqL1xuXHQkJHNldCA9IHVuZGVmaW5lZDtcblxuXHQvKiogQHJldHVybnMge3ZvaWR9ICovXG5cdCRkZXN0cm95KCkge1xuXHRcdGRlc3Ryb3lfY29tcG9uZW50KHRoaXMsIDEpO1xuXHRcdHRoaXMuJGRlc3Ryb3kgPSBub29wO1xuXHR9XG5cblx0LyoqXG5cdCAqIEB0ZW1wbGF0ZSB7RXh0cmFjdDxrZXlvZiBFdmVudHMsIHN0cmluZz59IEtcblx0ICogQHBhcmFtIHtLfSB0eXBlXG5cdCAqIEBwYXJhbSB7KChlOiBFdmVudHNbS10pID0+IHZvaWQpIHwgbnVsbCB8IHVuZGVmaW5lZH0gY2FsbGJhY2tcblx0ICogQHJldHVybnMgeygpID0+IHZvaWR9XG5cdCAqL1xuXHQkb24odHlwZSwgY2FsbGJhY2spIHtcblx0XHRpZiAoIWlzX2Z1bmN0aW9uKGNhbGxiYWNrKSkge1xuXHRcdFx0cmV0dXJuIG5vb3A7XG5cdFx0fVxuXHRcdGNvbnN0IGNhbGxiYWNrcyA9IHRoaXMuJCQuY2FsbGJhY2tzW3R5cGVdIHx8ICh0aGlzLiQkLmNhbGxiYWNrc1t0eXBlXSA9IFtdKTtcblx0XHRjYWxsYmFja3MucHVzaChjYWxsYmFjayk7XG5cdFx0cmV0dXJuICgpID0+IHtcblx0XHRcdGNvbnN0IGluZGV4ID0gY2FsbGJhY2tzLmluZGV4T2YoY2FsbGJhY2spO1xuXHRcdFx0aWYgKGluZGV4ICE9PSAtMSkgY2FsbGJhY2tzLnNwbGljZShpbmRleCwgMSk7XG5cdFx0fTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge1BhcnRpYWw8UHJvcHM+fSBwcm9wc1xuXHQgKiBAcmV0dXJucyB7dm9pZH1cblx0ICovXG5cdCRzZXQocHJvcHMpIHtcblx0XHRpZiAodGhpcy4kJHNldCAmJiAhaXNfZW1wdHkocHJvcHMpKSB7XG5cdFx0XHR0aGlzLiQkLnNraXBfYm91bmQgPSB0cnVlO1xuXHRcdFx0dGhpcy4kJHNldChwcm9wcyk7XG5cdFx0XHR0aGlzLiQkLnNraXBfYm91bmQgPSBmYWxzZTtcblx0XHR9XG5cdH1cbn1cblxuLyoqXG4gKiBAdHlwZWRlZiB7T2JqZWN0fSBDdXN0b21FbGVtZW50UHJvcERlZmluaXRpb25cbiAqIEBwcm9wZXJ0eSB7c3RyaW5nfSBbYXR0cmlidXRlXVxuICogQHByb3BlcnR5IHtib29sZWFufSBbcmVmbGVjdF1cbiAqIEBwcm9wZXJ0eSB7J1N0cmluZyd8J0Jvb2xlYW4nfCdOdW1iZXInfCdBcnJheSd8J09iamVjdCd9IFt0eXBlXVxuICovXG4iLCAiLy8gZ2VuZXJhdGVkIGR1cmluZyByZWxlYXNlLCBkbyBub3QgbW9kaWZ5XG5cbi8qKlxuICogVGhlIGN1cnJlbnQgdmVyc2lvbiwgYXMgc2V0IGluIHBhY2thZ2UuanNvbi5cbiAqXG4gKiBodHRwczovL3N2ZWx0ZS5kZXYvZG9jcy9zdmVsdGUtY29tcGlsZXIjc3ZlbHRlLXZlcnNpb25cbiAqIEB0eXBlIHtzdHJpbmd9XG4gKi9cbmV4cG9ydCBjb25zdCBWRVJTSU9OID0gJzQuMi43JztcbmV4cG9ydCBjb25zdCBQVUJMSUNfVkVSU0lPTiA9ICc0JztcbiIsICJpbXBvcnQgeyBQVUJMSUNfVkVSU0lPTiB9IGZyb20gJy4uLy4uLy4uL3NoYXJlZC92ZXJzaW9uLmpzJztcblxuaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnKVxuXHQvLyBAdHMtaWdub3JlXG5cdCh3aW5kb3cuX19zdmVsdGUgfHwgKHdpbmRvdy5fX3N2ZWx0ZSA9IHsgdjogbmV3IFNldCgpIH0pKS52LmFkZChQVUJMSUNfVkVSU0lPTik7XG4iLCAiPHNjcmlwdCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IGFmdGVyVXBkYXRlIH0gZnJvbSAnc3ZlbHRlJ1xuXG5leHBvcnQgbGV0IHJlbmRlcjogKGNvbnRlbnQ6IHN0cmluZywgZWw6IEhUTUxFbGVtZW50KSA9PiB2b2lkXG5leHBvcnQgbGV0IGNvbnRlbnQ6IHN0cmluZ1xubGV0IGVsOiBIVE1MRGl2RWxlbWVudFxuYWZ0ZXJVcGRhdGUoKCkgPT4ge1xuICAgIGVsLmVtcHR5KClcbiAgICByZW5kZXIoY29udGVudCwgZWwpXG59KVxuPC9zY3JpcHQ+XG5cbjxkaXYgYmluZDp0aGlzPXtlbH0gY2xhc3M9XCJwb21vZG9yby10YXNrcy1pdGVtLWRlc2NcIj48L2Rpdj5cblxuPHN0eWxlPlxuLnBvbW9kb3JvLXRhc2tzLWl0ZW0tZGVzYyB7XG4gICAgZmxleDogMTtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIHBvaW50ZXItZXZlbnRzOiBub25lO1xuICAgIGN1cnNvcjogcG9pbnRlcjtcbn1cbjwvc3R5bGU+XG4iLCAiaW1wb3J0IHsgdHlwZSBBcHAsIFRGaWxlLCBtb21lbnQgfSBmcm9tICdvYnNpZGlhbidcbmltcG9ydCB7IHR5cGUgVGltZXJMb2cgfSBmcm9tICdMb2dnZXInXG5pbXBvcnQge1xuICAgIGdldERhaWx5Tm90ZSxcbiAgICBjcmVhdGVEYWlseU5vdGUsXG4gICAgZ2V0QWxsRGFpbHlOb3RlcyxcbiAgICBnZXRXZWVrbHlOb3RlLFxuICAgIGNyZWF0ZVdlZWtseU5vdGUsXG4gICAgZ2V0QWxsV2Vla2x5Tm90ZXMsXG59IGZyb20gJ29ic2lkaWFuLWRhaWx5LW5vdGVzLWludGVyZmFjZSdcbmltcG9ydCB7XG4gICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucyxcbiAgICB0eXBlIFRhc2tDb21wb25lbnRzLFxufSBmcm9tICdzZXJpYWxpemVyL1Rhc2tNb2RlbHMnXG5cbmV4cG9ydCB7XG4gICAgYXBwSGFzRGFpbHlOb3Rlc1BsdWdpbkxvYWRlZCxcbiAgICBhcHBIYXNXZWVrbHlOb3Rlc1BsdWdpbkxvYWRlZCxcbn0gZnJvbSAnb2JzaWRpYW4tZGFpbHktbm90ZXMtaW50ZXJmYWNlJ1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0VGVtcGxhdGVyKGFwcDogQXBwKSB7XG4gICAgcmV0dXJuIGFwcC5wbHVnaW5zLnBsdWdpbnNbJ3RlbXBsYXRlci1vYnNpZGlhbiddXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBwYXJzZVdpdGhUZW1wbGF0ZXIoXG4gICAgYXBwOiBBcHAsXG4gICAgdGZpbGU6IFRGaWxlLFxuICAgIHRlbXBsYXRlQ29udGVudDogc3RyaW5nLFxuICAgIGxvZzogVGltZXJMb2csXG4pIHtcbiAgICBjb25zdCB0ZW1wbGF0ZXIgPSBnZXRUZW1wbGF0ZXIoYXBwKVxuXG4gICAgaWYgKCF0ZW1wbGF0ZXIpIHJldHVybiB0ZW1wbGF0ZUNvbnRlbnRcblxuICAgIGNvbnN0IHByZWFtYmxlID0gYDwlKiBjb25zdCBsb2cgPSAke0pTT04uc3RyaW5naWZ5KFxuICAgICAgICBsb2csXG4gICAgKX07IGxvZy5iZWdpbiA9IG1vbWVudChsb2cuYmVnaW4pOyBsb2cuZW5kID0gbW9tZW50KGxvZy5lbmQpOyAlPmBcblxuICAgIHJldHVybiBhd2FpdCAoXG4gICAgICAgIHRlbXBsYXRlci50ZW1wbGF0ZXIgYXMge1xuICAgICAgICAgICAgcGFyc2VfdGVtcGxhdGU6IChcbiAgICAgICAgICAgICAgICBvcHQ6IHsgdGFyZ2V0X2ZpbGU6IFRGaWxlOyBydW5fbW9kZTogbnVtYmVyIH0sXG4gICAgICAgICAgICAgICAgY29udGVudDogc3RyaW5nLFxuICAgICAgICAgICAgKSA9PiBQcm9taXNlPHN0cmluZz5cbiAgICAgICAgfVxuICAgICkucGFyc2VfdGVtcGxhdGUoXG4gICAgICAgIHsgdGFyZ2V0X2ZpbGU6IHRmaWxlLCBydW5fbW9kZTogNCB9LFxuICAgICAgICBgJHtwcmVhbWJsZX0ke3RlbXBsYXRlQ29udGVudH1gLFxuICAgIClcbn1cblxuZXhwb3J0IGNvbnN0IGVuc3VyZUZpbGVFeGlzdHMgPSBhc3luYyAoXG4gICAgYXBwOiBBcHAsXG4gICAgcGF0aDogc3RyaW5nLFxuKTogUHJvbWlzZTxURmlsZT4gPT4ge1xuICAgIGNvbnN0IGRpcnMgPSBwYXRoLnJlcGxhY2UoL1xcXFwvZywgJy8nKS5zcGxpdCgnLycpXG4gICAgZGlycy5wb3AoKSAvLyByZW1vdmUgYmFzZW5hbWVcblxuICAgIGlmIChkaXJzLmxlbmd0aCkge1xuICAgICAgICBjb25zdCBkaXIgPSBqb2luKC4uLmRpcnMpXG4gICAgICAgIGlmICghYXBwLnZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChkaXIpKSB7XG4gICAgICAgICAgICBhd2FpdCBhcHAudmF1bHQuY3JlYXRlRm9sZGVyKGRpcilcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGZpbGUgPSBhcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKHBhdGgpXG4gICAgaWYgKGZpbGUpIHtcbiAgICAgICAgaWYgKGZpbGUgaW5zdGFuY2VvZiBURmlsZSkge1xuICAgICAgICAgICAgY29uc3QgbWQgPSBmaWxlIGFzIFRGaWxlXG4gICAgICAgICAgICBpZiAobWQuZXh0ZW5zaW9uID09ICdtZCcpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gbWRcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBpbnZhbGlkIGZpbGUgZXh0ZW5zaW9uOiAke21kLmV4dGVuc2lvbn1gKVxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBpbnZhbGlkIGZpbGUgcGF0aDogJHtwYXRofWApXG4gICAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm4gYXdhaXQgYXBwLnZhdWx0LmNyZWF0ZShwYXRoLCAnJylcbiAgICB9XG59XG5cbmV4cG9ydCBjb25zdCBqb2luID0gKC4uLnBhcnRTZWdtZW50czogc3RyaW5nW10pOiBzdHJpbmcgPT4ge1xuICAgIC8vIFNwbGl0IHRoZSBpbnB1dHMgaW50byBhIGxpc3Qgb2YgcGF0aCBjb21tYW5kcy5cbiAgICBsZXQgcGFydHM6IHN0cmluZ1tdID0gW11cbiAgICBmb3IgKGxldCBpID0gMCwgbCA9IHBhcnRTZWdtZW50cy5sZW5ndGg7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgcGFydHMgPSBwYXJ0cy5jb25jYXQocGFydFNlZ21lbnRzW2ldLnNwbGl0KCcvJykpXG4gICAgfVxuICAgIC8vIEludGVycHJldCB0aGUgcGF0aCBjb21tYW5kcyB0byBnZXQgdGhlIG5ldyByZXNvbHZlZCBwYXRoLlxuICAgIGNvbnN0IG5ld1BhcnRzID0gW11cbiAgICBmb3IgKGxldCBpID0gMCwgbCA9IHBhcnRzLmxlbmd0aDsgaSA8IGw7IGkrKykge1xuICAgICAgICBjb25zdCBwYXJ0ID0gcGFydHNbaV1cbiAgICAgICAgLy8gUmVtb3ZlIGxlYWRpbmcgYW5kIHRyYWlsaW5nIHNsYXNoZXNcbiAgICAgICAgLy8gQWxzbyByZW1vdmUgXCIuXCIgc2VnbWVudHNcbiAgICAgICAgaWYgKCFwYXJ0IHx8IHBhcnQgPT09ICcuJykgY29udGludWVcbiAgICAgICAgLy8gUHVzaCBuZXcgcGF0aCBzZWdtZW50cy5cbiAgICAgICAgZWxzZSBuZXdQYXJ0cy5wdXNoKHBhcnQpXG4gICAgfVxuICAgIC8vIFByZXNlcnZlIHRoZSBpbml0aWFsIHNsYXNoIGlmIHRoZXJlIHdhcyBvbmUuXG4gICAgaWYgKHBhcnRzWzBdID09PSAnJykgbmV3UGFydHMudW5zaGlmdCgnJylcbiAgICAvLyBUdXJuIGJhY2sgaW50byBhIHNpbmdsZSBzdHJpbmcgcGF0aC5cbiAgICByZXR1cm4gbmV3UGFydHMuam9pbignLycpXG59XG5cbmV4cG9ydCBjb25zdCBnZXREYWlseU5vdGVGaWxlID0gYXN5bmMgKCk6IFByb21pc2U8VEZpbGU+ID0+IHtcbiAgICBjb25zdCBmaWxlID0gZ2V0RGFpbHlOb3RlKG1vbWVudCgpIGFzIGFueSwgZ2V0QWxsRGFpbHlOb3RlcygpKVxuICAgIGlmICghZmlsZSkge1xuICAgICAgICByZXR1cm4gYXdhaXQgY3JlYXRlRGFpbHlOb3RlKG1vbWVudCgpIGFzIGFueSlcbiAgICB9XG4gICAgcmV0dXJuIGZpbGVcbn1cblxuZXhwb3J0IGNvbnN0IGdldFdlZWtseU5vdGVGaWxlID0gYXN5bmMgKCk6IFByb21pc2U8VEZpbGU+ID0+IHtcbiAgICBjb25zdCBmaWxlID0gZ2V0V2Vla2x5Tm90ZShtb21lbnQoKSBhcyBhbnksIGdldEFsbFdlZWtseU5vdGVzKCkpXG4gICAgaWYgKCFmaWxlKSB7XG4gICAgICAgIHJldHVybiBhd2FpdCBjcmVhdGVXZWVrbHlOb3RlKG1vbWVudCgpIGFzIGFueSlcbiAgICB9XG4gICAgcmV0dXJuIGZpbGVcbn1cblxuZXhwb3J0IGNvbnN0IGFwcGVuZEZpbGUgPSBhc3luYyAoXG4gICAgYXBwOiBBcHAsXG4gICAgZmlsZTogVEZpbGUsXG4gICAgbG9nVGV4dDogc3RyaW5nLFxuKTogUHJvbWlzZTx2b2lkPiA9PiB7XG4gICAgYXdhaXQgYXBwLnZhdWx0LmFwcGVuZChmaWxlLCBsb2dUZXh0KVxufVxuXG5jb25zdCBIQVNIX1RBR1NfUkVHX0VYUCA9IC8oXnxcXHMpI1teICFAIyQlXiYqKCksLj9cIjp7fXw8Pl0rL2dcblxuZXhwb3J0IGZ1bmN0aW9uIGV4dHJhY3RIYXNodGFncyhkZXNjcmlwdGlvbjogc3RyaW5nKTogc3RyaW5nW10ge1xuICAgIHJldHVybiBkZXNjcmlwdGlvbi5tYXRjaChIQVNIX1RBR1NfUkVHX0VYUCk/Lm1hcCgodGFnKSA9PiB0YWcudHJpbSgpKSA/PyBbXVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZXh0cmFjdFRhc2tDb21wb25lbnRzKGxpbmU6IHN0cmluZyk6IFRhc2tDb21wb25lbnRzIHwgbnVsbCB7XG4gICAgLy8gQ2hlY2sgdGhlIGxpbmUgdG8gc2VlIGlmIGl0IGlzIGEgbWFya2Rvd24gdGFzay5cbiAgICBjb25zdCByZWdleE1hdGNoID0gbGluZS5tYXRjaChUYXNrUmVndWxhckV4cHJlc3Npb25zLnRhc2tSZWdleClcbiAgICBpZiAocmVnZXhNYXRjaCA9PT0gbnVsbCkge1xuICAgICAgICByZXR1cm4gbnVsbFxuICAgIH1cblxuICAgIGNvbnN0IGluZGVudGF0aW9uID0gcmVnZXhNYXRjaFsxXVxuICAgIGNvbnN0IGxpc3RNYXJrZXIgPSByZWdleE1hdGNoWzJdXG5cbiAgICAvLyBHZXQgdGhlIHN0YXR1cyBvZiB0aGUgdGFzay5cbiAgICBjb25zdCBzdGF0dXNTdHJpbmcgPSByZWdleE1hdGNoWzNdXG4gICAgY29uc3Qgc3RhdHVzID0gc3RhdHVzU3RyaW5nXG5cbiAgICAvLyBtYXRjaFs0XSBpbmNsdWRlcyB0aGUgd2hvbGUgYm9keSBvZiB0aGUgdGFzayBhZnRlciB0aGUgYnJhY2tldHMuXG4gICAgbGV0IGJvZHkgPSByZWdleE1hdGNoWzRdLnRyaW0oKVxuXG4gICAgLy8gTWF0Y2ggZm9yIGJsb2NrIGxpbmsgYW5kIHJlbW92ZSBpZiBmb3VuZC4gQWx3YXlzIGV4cGVjdGVkIHRvIGJlXG4gICAgLy8gYXQgdGhlIGVuZCBvZiB0aGUgbGluZS5cbiAgICBjb25zdCBibG9ja0xpbmtNYXRjaCA9IGJvZHkubWF0Y2goVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5ibG9ja0xpbmtSZWdleClcbiAgICBjb25zdCBibG9ja0xpbmsgPSBibG9ja0xpbmtNYXRjaCAhPT0gbnVsbCA/IGJsb2NrTGlua01hdGNoWzBdIDogJydcblxuICAgIGlmIChibG9ja0xpbmsgIT09ICcnKSB7XG4gICAgICAgIGJvZHkgPSBib2R5LnJlcGxhY2UoVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5ibG9ja0xpbmtSZWdleCwgJycpLnRyaW0oKVxuICAgIH1cbiAgICByZXR1cm4geyBpbmRlbnRhdGlvbiwgbGlzdE1hcmtlciwgc3RhdHVzLCBib2R5LCBibG9ja0xpbmsgfVxufVxuXG4vKipcbiAqIFRha2VzIGEgcmVnZXggb2YgdGhlIGZvcm0gJ2tleTo6IHZhbHVlJyBhbmQgdHVybnMgaXQgaW50byBhIHJlZ2V4IHRoYXQgY2FuIHBhcnNlXG4gKiBEYXRhdmlldyBpbmxpbmUgZmllbGQsIGkuZSBlaXRoZXI7XG4gKiAgICAgKiAoa2V5OjogdmFsdWUpXG4gKiAgICAgKiBba2V5OjogdmFsdWVdXG4gKlxuICogVGhlcmUgY2FuIGJlIGFuIGFyYml0cmFyeSBhbW91bnQgb2YgaG9yaXpvbnRhbCB3aGl0ZXNwYWNlIGFyb3VuZCB0aGUga2V5IHZhbHVlIHBhaXIsXG4gKiBhbmQgYWZ0ZXIgdGhlICc6OidcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHRvSW5saW5lRmllbGRSZWdleChpbm5lckZpZWxkUmVnZXg6IFJlZ0V4cCk6IFJlZ0V4cCB7XG4gICAgLyoqXG4gICAgICogRmlyc3QsIEknbSBzb3JyeSB0aGlzIGxvb2tzIHNvIGJhZC4gSmF2YXNjcmlwdCdzIHJlZ2V4IGVuZ2luZSBsYWNrcyBzb21lXG4gICAgICogY29udmVuaWVuY2VzIGZyb20gb3RoZXIgZW5naW5lcyBsaWtlIFBDUkUgKGR1cGxpY2F0ZSBuYW1lZCBncm91cHMpXG4gICAgICogdGhhdCB3b3VsZCd2ZSBtYWRlIHRoaXMgZWFzaWVyIHRvIGV4cHJlc3MgaW4gYSByZWFkYWJsZSB3YXkuXG4gICAgICpcbiAgICAgKiBUaGUgaWRlYSBoZXJlIGlzIHRoYXQgd2UncmUgdHJ5aW5nIHRvIHNheSwgaW4gRW5nbGlzaDpcbiAgICAgKlxuICAgICAqICAgICBcIntAbGluayBpbm5lckZpZWxkUmVnZXh9IGNhbiBlaXRoZXIgYmUgc3Vycm91bmRlZCBieSBzcXVhcmUgYnJhY2tldHMgYFtdYFxuICAgICAqICAgICBvciBwYXJlbnMgYCgpYFwiXG4gICAgICpcbiAgICAgKiBCdXQgdGhlcmUgaXMgYWRkZWQgY29tcGxleGl0eSBiZWNhdXNlIHdlIHdhbnQgdG8gZGlzYWxsb3cgbWlzbWF0Y2hlZCBwYWlyc1xuICAgICAqICAgKGkuZS4gbm8gYFtrZXk6OnZhbHVlKSBvciAoa2V5Ojp2YWx1ZV1gKS4gQW5kIHdlIGhhdmUgdG8gdGFrZSBjYXJlIHRvIG5vdFxuICAgICAqIGludHJvZHVjZSBuZXcgY2FwdHVyZSBncm91cHMsIHNpbmNlIGlubmVyRmllbGRSZWdleCBtYXkgY29udGFpbiBjYXB0dXJlIGdyb3Vwc1xuICAgICAqIGFuZCBkZXBlbmQgb24gdGhlIG51bWJlcmluZy5cbiAgICAgKlxuICAgICAqIFdlIGFjaGlldmUgdGhpcyBieSB1c2luZyBhIHZhcmlhYmxlIGxlbmd0aCwgcG9zaXRpdmUgbG9va2FoZWFkIHRvIGFzc2VydFxuICAgICAqIFwiT25seSBtYXRjaCBhIHRoZSBmaXJzdCBlbGVtZW50IG9mIHRoZSBwYWlyIGlmIHRoZSBvdGhlciBlbGVtZW50IGlzIHNvbWV3aGVyZSBmdXJ0aGVyIGluIHRoZSBzdHJpbmdcIi5cbiAgICAgKlxuICAgICAqIFRoaXMgaXMgbGlrZWx5IHNvbWV3aGF0IGZyYWdpbGUuXG4gICAgICpcbiAgICAgKi9cbiAgICBjb25zdCBmaWVsZFJlZ2V4ID0gKFxuICAgICAgICBbXG4gICAgICAgICAgICAnKD86JyxcbiAgICAgICAgICAgIC8qICAgICAqLyAvKD89W15cXF1dK1xcXSlcXFsvLCAvLyBUcnkgdG8gbWF0Y2ggJ1snIGlmIHRoZXJlJ3MgYSAnXScgbGF0ZXIgaW4gdGhlIHN0cmluZ1xuICAgICAgICAgICAgLyogICAgKi8gJ3wnLFxuICAgICAgICAgICAgLyogICAgICovIC8oPz1bXildK1xcKSlcXCgvLCAvLyBPdGhlcndpc2UsIG1hdGNoICcoJyBpZiB0aGVyZSdzIGEgJyknIGxhdGVyIGluIHRoZSBzdHJpbmdcbiAgICAgICAgICAgICcpJyxcbiAgICAgICAgICAgIC8gKi8sXG4gICAgICAgICAgICBpbm5lckZpZWxkUmVnZXgsXG4gICAgICAgICAgICAvICovLFxuICAgICAgICAgICAgL1spXFxdXS8sXG4gICAgICAgICAgICAvKD86ICosKT8vLCAvLyBBbGxvdyB0cmFpbGluZyBjb21tYSwgZW5hYmxlcyB3b3JrYXJvdW5kIGZyb20gIzE5MTMgZm9yIHJlbmRlcmluZyBpc3N1ZVxuICAgICAgICAgICAgLyQvLCAvLyBSZWdleGVzIGFyZSBtYXRjaGVkIGZyb20gdGhlIGVuZCBvZiB0aGUgc3RyaW5nIGZvcndhcmRzXG4gICAgICAgIF0gYXMgY29uc3RcbiAgICApXG4gICAgICAgIC5tYXAoKHZhbCkgPT4gKHZhbCBpbnN0YW5jZW9mIFJlZ0V4cCA/IHZhbC5zb3VyY2UgOiB2YWwpKVxuICAgICAgICAuam9pbignJylcbiAgICByZXR1cm4gbmV3IFJlZ0V4cChmaWVsZFJlZ2V4LCBpbm5lckZpZWxkUmVnZXguZmxhZ3MpXG59XG4iLCAiZXhwb3J0IHR5cGUgVGFza0xheW91dENvbXBvbmVudCA9XG4gICAgLy8gTkVXX1RBU0tfRklFTERfRURJVF9SRVFVSVJFRFxuICAgIHwgJ2Rlc2NyaXB0aW9uJ1xuICAgIHwgJ3ByaW9yaXR5J1xuICAgIHwgJ3JlY3VycmVuY2VSdWxlJ1xuICAgIHwgJ2NyZWF0ZWREYXRlJ1xuICAgIHwgJ3N0YXJ0RGF0ZSdcbiAgICB8ICdzY2hlZHVsZWREYXRlJ1xuICAgIHwgJ2R1ZURhdGUnXG4gICAgfCAnZG9uZURhdGUnXG4gICAgfCAnY2FuY2VsbGVkRGF0ZSdcbiAgICB8ICdibG9ja0xpbmsnXG5cbi8qKlxuICogV2hlbiBzb3J0aW5nLCBtYWtlIHN1cmUgbG93IGFsd2F5cyBjb21lcyBhZnRlciBub25lLiBUaGlzIHdheSBhbnkgdGFza3Mgd2l0aCBsb3cgd2lsbCBiZSBiZWxvdyBhbnkgZXhpdGluZ1xuICogdGFza3MgdGhhdCBoYXZlIG5vIHByaW9yaXR5IHdoaWNoIHdvdWxkIGJlIHRoZSBkZWZhdWx0LlxuICpcbiAqIFZhbHVlcyBjYW4gYmUgY29udmVydGVkIHRvIHN0cmluZ3Mgd2l0aDpcbiAqIC0ge0BsaW5rIHByaW9yaXR5TmFtZVVzaW5nTm9uZX0gaW4ge0BsaW5rIFByaW9yaXR5VG9vbHN9XG4gKiAtIHtAbGluayBwcmlvcml0eU5hbWVVc2luZ05vcm1hbH0gaW4ge0BsaW5rIFByaW9yaXR5VG9vbHN9XG4gKlxuICogQGV4cG9ydFxuICogQGVudW0ge251bWJlcn1cbiAqL1xuZXhwb3J0IGVudW0gUHJpb3JpdHkge1xuICAgIEhpZ2hlc3QgPSAnMCcsXG4gICAgSGlnaCA9ICcxJyxcbiAgICBNZWRpdW0gPSAnMicsXG4gICAgTm9uZSA9ICczJyxcbiAgICBMb3cgPSAnNCcsXG4gICAgTG93ZXN0ID0gJzUnLFxufVxuZXhwb3J0IGludGVyZmFjZSBUYXNrQ29tcG9uZW50cyB7XG4gICAgaW5kZW50YXRpb246IHN0cmluZ1xuICAgIGxpc3RNYXJrZXI6IHN0cmluZ1xuICAgIHN0YXR1czogc3RyaW5nXG4gICAgYm9keTogc3RyaW5nXG4gICAgYmxvY2tMaW5rOiBzdHJpbmdcbn1cblxuZXhwb3J0IGNsYXNzIFRhc2tSZWd1bGFyRXhwcmVzc2lvbnMge1xuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgZGF0ZUZvcm1hdCA9ICdZWVlZLU1NLUREJ1xuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgZGF0ZVRpbWVGb3JtYXQgPSAnWVlZWS1NTS1ERCBISDptbSdcblxuICAgIC8vIE1hdGNoZXMgaW5kZW50YXRpb24gYmVmb3JlIGEgbGlzdCBtYXJrZXIgKGluY2x1ZGluZyA+IGZvciBwb3RlbnRpYWxseSBuZXN0ZWQgYmxvY2txdW90ZXMgb3IgT2JzaWRpYW4gY2FsbG91dHMpXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBpbmRlbnRhdGlvblJlZ2V4ID0gL14oW1xcc1xcdD5dKikvXG5cbiAgICAvLyBNYXRjaGVzIC0gKiBhbmQgKyBsaXN0IG1hcmtlcnMsIG9yIG51bWJlcmVkIGxpc3QgbWFya2VycyAoZWcgMS4pXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBsaXN0TWFya2VyUmVnZXggPSAvKFstKitdfFswLTldK1xcLikvXG5cbiAgICAvLyBNYXRjaGVzIGEgY2hlY2tib3ggYW5kIHNhdmVzIHRoZSBzdGF0dXMgY2hhcmFjdGVyIGluc2lkZVxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgY2hlY2tib3hSZWdleCA9IC9cXFsoLilcXF0vdVxuXG4gICAgLy8gTWF0Y2hlcyB0aGUgcmVzdCBvZiB0aGUgdGFzayBhZnRlciB0aGUgY2hlY2tib3guXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBhZnRlckNoZWNrYm94UmVnZXggPSAvICooLiopL3VcblxuICAgIC8vIE1haW4gcmVnZXggZm9yIHBhcnNpbmcgYSBsaW5lLiBJdCBtYXRjaGVzIHRoZSBmb2xsb3dpbmc6XG4gICAgLy8gLSBJbmRlbnRhdGlvblxuICAgIC8vIC0gTGlzdCBtYXJrZXJcbiAgICAvLyAtIFN0YXR1cyBjaGFyYWN0ZXJcbiAgICAvLyAtIFJlc3Qgb2YgdGFzayBhZnRlciBjaGVja2JveCBtYXJrZG93blxuICAgIC8vIFNlZSBUYXNrLmV4dHJhY3RUYXNrQ29tcG9uZW50cygpIGZvciBhYnN0cmFjdGlvbiBhcm91bmQgdGhpcyByZWd1bGFyIGV4cHJlc3Npb24uXG4gICAgLy8gVGhhdCBpcyBwcml2YXRlIGZvciBub3csIGJ1dCBjb3VsZCBiZSBtYWRlIHB1YmxpYyBpbiBmdXR1cmUgaWYgbmVlZGVkLlxuICAgIHB1YmxpYyBzdGF0aWMgcmVhZG9ubHkgdGFza1JlZ2V4ID0gbmV3IFJlZ0V4cChcbiAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5pbmRlbnRhdGlvblJlZ2V4LnNvdXJjZSArXG4gICAgICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmxpc3RNYXJrZXJSZWdleC5zb3VyY2UgK1xuICAgICAgICAgICAgJyArJyArXG4gICAgICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmNoZWNrYm94UmVnZXguc291cmNlICtcbiAgICAgICAgICAgIFRhc2tSZWd1bGFyRXhwcmVzc2lvbnMuYWZ0ZXJDaGVja2JveFJlZ2V4LnNvdXJjZSxcbiAgICAgICAgJ3UnLFxuICAgIClcblxuICAgIC8vIFVzZWQgd2l0aCB0aGUgXCJDcmVhdGUgb3IgRWRpdCBUYXNrXCIgY29tbWFuZCB0byBwYXJzZSBpbmRlbnRhdGlvbiBhbmQgc3RhdHVzIGlmIHByZXNlbnRcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IG5vblRhc2tSZWdleCA9IG5ldyBSZWdFeHAoXG4gICAgICAgIFRhc2tSZWd1bGFyRXhwcmVzc2lvbnMuaW5kZW50YXRpb25SZWdleC5zb3VyY2UgK1xuICAgICAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5saXN0TWFya2VyUmVnZXguc291cmNlICtcbiAgICAgICAgICAgICc/ICooJyArXG4gICAgICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmNoZWNrYm94UmVnZXguc291cmNlICtcbiAgICAgICAgICAgICcpPycgK1xuICAgICAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5hZnRlckNoZWNrYm94UmVnZXguc291cmNlLFxuICAgICAgICAndScsXG4gICAgKVxuXG4gICAgLy8gVXNlZCB3aXRoIFwiVG9nZ2xlIERvbmVcIiBjb21tYW5kIHRvIGRldGVjdCBhIGxpc3QgaXRlbSB0aGF0IGNhbiBnZXQgYSBjaGVja2JveCBhZGRlZCB0byBpdC5cbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IGxpc3RJdGVtUmVnZXggPSBuZXcgUmVnRXhwKFxuICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmluZGVudGF0aW9uUmVnZXguc291cmNlICtcbiAgICAgICAgICAgIFRhc2tSZWd1bGFyRXhwcmVzc2lvbnMubGlzdE1hcmtlclJlZ2V4LnNvdXJjZSxcbiAgICApXG5cbiAgICAvLyBNYXRjaCBvbiBibG9jayBsaW5rIGF0IGVuZC5cbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IGJsb2NrTGlua1JlZ2V4ID0gLyBcXF5bYS16QS1aMC05LV0rJC91XG5cbiAgICAvLyBSZWdleCB0byBtYXRjaCBhbGwgaGFzaCB0YWdzLCBiYXNpY2FsbHkgaGFzaCBmb2xsb3dlZCBieSBhbnl0aGluZyBidXQgdGhlIGNoYXJhY3RlcnMgaW4gdGhlIG5lZ2F0aW9uLlxuICAgIC8vIFRvIGVuc3VyZSBVUkxzIGFyZSBub3QgY2F1Z2h0IGl0IGlzIGxvb2tpbmcgb2YgYmVnaW5uaW5nIG9mIHN0cmluZyB0YWcgYW5kIGFueVxuICAgIC8vIHRhZyB0aGF0IGhhcyBhIHNwYWNlIGluIGZyb250IG9mIGl0LiBBbnkgIyB0aGF0IGhhcyBhIGNoYXJhY3RlciBpbiBmcm9udFxuICAgIC8vIG9mIGl0IHdpbGwgYmUgaWdub3JlZC5cbiAgICAvLyBFWEFNUExFOlxuICAgIC8vIGRlc2NyaXB0aW9uOiAnI2RvZyAjY2FyIGh0dHA6Ly93d3cvZGRkI2VyZSAjaG91c2UnXG4gICAgLy8gbWF0Y2hlczogI2RvZywgI2NhciwgI2hvdXNlXG4gICAgLy8gTUFJTlRFTkFOQ0UgTk9URTpcbiAgICAvLyAgSWYgaGFzaFRhZ3MgaXMgbW9kaWZpZWQsIHBsZWFzZSB1cGRhdGUgJ1JlY29nbmlzaW5nIFRhZ3MnIGluIFRhZ3MubWQgaW4gdGhlIGRvY3MuXG4gICAgcHVibGljIHN0YXRpYyByZWFkb25seSBoYXNoVGFncyA9IC8oXnxcXHMpI1teICFAIyQlXiYqKCksLj9cIjp7fXw8Pl0rL2dcbiAgICBwdWJsaWMgc3RhdGljIHJlYWRvbmx5IGhhc2hUYWdzRnJvbUVuZCA9IG5ldyBSZWdFeHAoXG4gICAgICAgIHRoaXMuaGFzaFRhZ3Muc291cmNlICsgJyQnLFxuICAgIClcbn1cbiIsICJpbXBvcnQge1xuXHRydW5fYWxsLFxuXHRzdWJzY3JpYmUsXG5cdG5vb3AsXG5cdHNhZmVfbm90X2VxdWFsLFxuXHRpc19mdW5jdGlvbixcblx0Z2V0X3N0b3JlX3ZhbHVlXG59IGZyb20gJy4uL2ludGVybmFsL2luZGV4LmpzJztcblxuY29uc3Qgc3Vic2NyaWJlcl9xdWV1ZSA9IFtdO1xuXG4vKipcbiAqIENyZWF0ZXMgYSBgUmVhZGFibGVgIHN0b3JlIHRoYXQgYWxsb3dzIHJlYWRpbmcgYnkgc3Vic2NyaXB0aW9uLlxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZS1zdG9yZSNyZWFkYWJsZVxuICogQHRlbXBsYXRlIFRcbiAqIEBwYXJhbSB7VH0gW3ZhbHVlXSBpbml0aWFsIHZhbHVlXG4gKiBAcGFyYW0ge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5TdGFydFN0b3BOb3RpZmllcjxUPn0gW3N0YXJ0XVxuICogQHJldHVybnMge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5SZWFkYWJsZTxUPn1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlYWRhYmxlKHZhbHVlLCBzdGFydCkge1xuXHRyZXR1cm4ge1xuXHRcdHN1YnNjcmliZTogd3JpdGFibGUodmFsdWUsIHN0YXJ0KS5zdWJzY3JpYmVcblx0fTtcbn1cblxuLyoqXG4gKiBDcmVhdGUgYSBgV3JpdGFibGVgIHN0b3JlIHRoYXQgYWxsb3dzIGJvdGggdXBkYXRpbmcgYW5kIHJlYWRpbmcgYnkgc3Vic2NyaXB0aW9uLlxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZS1zdG9yZSN3cml0YWJsZVxuICogQHRlbXBsYXRlIFRcbiAqIEBwYXJhbSB7VH0gW3ZhbHVlXSBpbml0aWFsIHZhbHVlXG4gKiBAcGFyYW0ge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5TdGFydFN0b3BOb3RpZmllcjxUPn0gW3N0YXJ0XVxuICogQHJldHVybnMge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5Xcml0YWJsZTxUPn1cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHdyaXRhYmxlKHZhbHVlLCBzdGFydCA9IG5vb3ApIHtcblx0LyoqIEB0eXBlIHtpbXBvcnQoJy4vcHVibGljLmpzJykuVW5zdWJzY3JpYmVyfSAqL1xuXHRsZXQgc3RvcDtcblx0LyoqIEB0eXBlIHtTZXQ8aW1wb3J0KCcuL3ByaXZhdGUuanMnKS5TdWJzY3JpYmVJbnZhbGlkYXRlVHVwbGU8VD4+fSAqL1xuXHRjb25zdCBzdWJzY3JpYmVycyA9IG5ldyBTZXQoKTtcblx0LyoqIEBwYXJhbSB7VH0gbmV3X3ZhbHVlXG5cdCAqIEByZXR1cm5zIHt2b2lkfVxuXHQgKi9cblx0ZnVuY3Rpb24gc2V0KG5ld192YWx1ZSkge1xuXHRcdGlmIChzYWZlX25vdF9lcXVhbCh2YWx1ZSwgbmV3X3ZhbHVlKSkge1xuXHRcdFx0dmFsdWUgPSBuZXdfdmFsdWU7XG5cdFx0XHRpZiAoc3RvcCkge1xuXHRcdFx0XHQvLyBzdG9yZSBpcyByZWFkeVxuXHRcdFx0XHRjb25zdCBydW5fcXVldWUgPSAhc3Vic2NyaWJlcl9xdWV1ZS5sZW5ndGg7XG5cdFx0XHRcdGZvciAoY29uc3Qgc3Vic2NyaWJlciBvZiBzdWJzY3JpYmVycykge1xuXHRcdFx0XHRcdHN1YnNjcmliZXJbMV0oKTtcblx0XHRcdFx0XHRzdWJzY3JpYmVyX3F1ZXVlLnB1c2goc3Vic2NyaWJlciwgdmFsdWUpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdGlmIChydW5fcXVldWUpIHtcblx0XHRcdFx0XHRmb3IgKGxldCBpID0gMDsgaSA8IHN1YnNjcmliZXJfcXVldWUubGVuZ3RoOyBpICs9IDIpIHtcblx0XHRcdFx0XHRcdHN1YnNjcmliZXJfcXVldWVbaV1bMF0oc3Vic2NyaWJlcl9xdWV1ZVtpICsgMV0pO1xuXHRcdFx0XHRcdH1cblx0XHRcdFx0XHRzdWJzY3JpYmVyX3F1ZXVlLmxlbmd0aCA9IDA7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9XG5cdH1cblxuXHQvKipcblx0ICogQHBhcmFtIHtpbXBvcnQoJy4vcHVibGljLmpzJykuVXBkYXRlcjxUPn0gZm5cblx0ICogQHJldHVybnMge3ZvaWR9XG5cdCAqL1xuXHRmdW5jdGlvbiB1cGRhdGUoZm4pIHtcblx0XHRzZXQoZm4odmFsdWUpKTtcblx0fVxuXG5cdC8qKlxuXHQgKiBAcGFyYW0ge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5TdWJzY3JpYmVyPFQ+fSBydW5cblx0ICogQHBhcmFtIHtpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLkludmFsaWRhdG9yPFQ+fSBbaW52YWxpZGF0ZV1cblx0ICogQHJldHVybnMge2ltcG9ydCgnLi9wdWJsaWMuanMnKS5VbnN1YnNjcmliZXJ9XG5cdCAqL1xuXHRmdW5jdGlvbiBzdWJzY3JpYmUocnVuLCBpbnZhbGlkYXRlID0gbm9vcCkge1xuXHRcdC8qKiBAdHlwZSB7aW1wb3J0KCcuL3ByaXZhdGUuanMnKS5TdWJzY3JpYmVJbnZhbGlkYXRlVHVwbGU8VD59ICovXG5cdFx0Y29uc3Qgc3Vic2NyaWJlciA9IFtydW4sIGludmFsaWRhdGVdO1xuXHRcdHN1YnNjcmliZXJzLmFkZChzdWJzY3JpYmVyKTtcblx0XHRpZiAoc3Vic2NyaWJlcnMuc2l6ZSA9PT0gMSkge1xuXHRcdFx0c3RvcCA9IHN0YXJ0KHNldCwgdXBkYXRlKSB8fCBub29wO1xuXHRcdH1cblx0XHRydW4odmFsdWUpO1xuXHRcdHJldHVybiAoKSA9PiB7XG5cdFx0XHRzdWJzY3JpYmVycy5kZWxldGUoc3Vic2NyaWJlcik7XG5cdFx0XHRpZiAoc3Vic2NyaWJlcnMuc2l6ZSA9PT0gMCAmJiBzdG9wKSB7XG5cdFx0XHRcdHN0b3AoKTtcblx0XHRcdFx0c3RvcCA9IG51bGw7XG5cdFx0XHR9XG5cdFx0fTtcblx0fVxuXHRyZXR1cm4geyBzZXQsIHVwZGF0ZSwgc3Vic2NyaWJlIH07XG59XG5cbi8qKlxuICogRGVyaXZlZCB2YWx1ZSBzdG9yZSBieSBzeW5jaHJvbml6aW5nIG9uZSBvciBtb3JlIHJlYWRhYmxlIHN0b3JlcyBhbmRcbiAqIGFwcGx5aW5nIGFuIGFnZ3JlZ2F0aW9uIGZ1bmN0aW9uIG92ZXIgaXRzIGlucHV0IHZhbHVlcy5cbiAqXG4gKiBodHRwczovL3N2ZWx0ZS5kZXYvZG9jcy9zdmVsdGUtc3RvcmUjZGVyaXZlZFxuICogQHRlbXBsYXRlIHtpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLlN0b3Jlc30gU1xuICogQHRlbXBsYXRlIFRcbiAqIEBvdmVybG9hZFxuICogQHBhcmFtIHtTfSBzdG9yZXMgLSBpbnB1dCBzdG9yZXNcbiAqIEBwYXJhbSB7KHZhbHVlczogaW1wb3J0KCcuL3ByaXZhdGUuanMnKS5TdG9yZXNWYWx1ZXM8Uz4sIHNldDogKHZhbHVlOiBUKSA9PiB2b2lkLCB1cGRhdGU6IChmbjogaW1wb3J0KCcuL3B1YmxpYy5qcycpLlVwZGF0ZXI8VD4pID0+IHZvaWQpID0+IGltcG9ydCgnLi9wdWJsaWMuanMnKS5VbnN1YnNjcmliZXIgfCB2b2lkfSBmbiAtIGZ1bmN0aW9uIGNhbGxiYWNrIHRoYXQgYWdncmVnYXRlcyB0aGUgdmFsdWVzXG4gKiBAcGFyYW0ge1R9IFtpbml0aWFsX3ZhbHVlXSAtIGluaXRpYWwgdmFsdWVcbiAqIEByZXR1cm5zIHtpbXBvcnQoJy4vcHVibGljLmpzJykuUmVhZGFibGU8VD59XG4gKi9cblxuLyoqXG4gKiBEZXJpdmVkIHZhbHVlIHN0b3JlIGJ5IHN5bmNocm9uaXppbmcgb25lIG9yIG1vcmUgcmVhZGFibGUgc3RvcmVzIGFuZFxuICogYXBwbHlpbmcgYW4gYWdncmVnYXRpb24gZnVuY3Rpb24gb3ZlciBpdHMgaW5wdXQgdmFsdWVzLlxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZS1zdG9yZSNkZXJpdmVkXG4gKiBAdGVtcGxhdGUge2ltcG9ydCgnLi9wcml2YXRlLmpzJykuU3RvcmVzfSBTXG4gKiBAdGVtcGxhdGUgVFxuICogQG92ZXJsb2FkXG4gKiBAcGFyYW0ge1N9IHN0b3JlcyAtIGlucHV0IHN0b3Jlc1xuICogQHBhcmFtIHsodmFsdWVzOiBpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLlN0b3Jlc1ZhbHVlczxTPikgPT4gVH0gZm4gLSBmdW5jdGlvbiBjYWxsYmFjayB0aGF0IGFnZ3JlZ2F0ZXMgdGhlIHZhbHVlc1xuICogQHBhcmFtIHtUfSBbaW5pdGlhbF92YWx1ZV0gLSBpbml0aWFsIHZhbHVlXG4gKiBAcmV0dXJucyB7aW1wb3J0KCcuL3B1YmxpYy5qcycpLlJlYWRhYmxlPFQ+fVxuICovXG5cbi8qKlxuICogQHRlbXBsYXRlIHtpbXBvcnQoJy4vcHJpdmF0ZS5qcycpLlN0b3Jlc30gU1xuICogQHRlbXBsYXRlIFRcbiAqIEBwYXJhbSB7U30gc3RvcmVzXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmblxuICogQHBhcmFtIHtUfSBbaW5pdGlhbF92YWx1ZV1cbiAqIEByZXR1cm5zIHtpbXBvcnQoJy4vcHVibGljLmpzJykuUmVhZGFibGU8VD59XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBkZXJpdmVkKHN0b3JlcywgZm4sIGluaXRpYWxfdmFsdWUpIHtcblx0Y29uc3Qgc2luZ2xlID0gIUFycmF5LmlzQXJyYXkoc3RvcmVzKTtcblx0LyoqIEB0eXBlIHtBcnJheTxpbXBvcnQoJy4vcHVibGljLmpzJykuUmVhZGFibGU8YW55Pj59ICovXG5cdGNvbnN0IHN0b3Jlc19hcnJheSA9IHNpbmdsZSA/IFtzdG9yZXNdIDogc3RvcmVzO1xuXHRpZiAoIXN0b3Jlc19hcnJheS5ldmVyeShCb29sZWFuKSkge1xuXHRcdHRocm93IG5ldyBFcnJvcignZGVyaXZlZCgpIGV4cGVjdHMgc3RvcmVzIGFzIGlucHV0LCBnb3QgYSBmYWxzeSB2YWx1ZScpO1xuXHR9XG5cdGNvbnN0IGF1dG8gPSBmbi5sZW5ndGggPCAyO1xuXHRyZXR1cm4gcmVhZGFibGUoaW5pdGlhbF92YWx1ZSwgKHNldCwgdXBkYXRlKSA9PiB7XG5cdFx0bGV0IHN0YXJ0ZWQgPSBmYWxzZTtcblx0XHRjb25zdCB2YWx1ZXMgPSBbXTtcblx0XHRsZXQgcGVuZGluZyA9IDA7XG5cdFx0bGV0IGNsZWFudXAgPSBub29wO1xuXHRcdGNvbnN0IHN5bmMgPSAoKSA9PiB7XG5cdFx0XHRpZiAocGVuZGluZykge1xuXHRcdFx0XHRyZXR1cm47XG5cdFx0XHR9XG5cdFx0XHRjbGVhbnVwKCk7XG5cdFx0XHRjb25zdCByZXN1bHQgPSBmbihzaW5nbGUgPyB2YWx1ZXNbMF0gOiB2YWx1ZXMsIHNldCwgdXBkYXRlKTtcblx0XHRcdGlmIChhdXRvKSB7XG5cdFx0XHRcdHNldChyZXN1bHQpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0Y2xlYW51cCA9IGlzX2Z1bmN0aW9uKHJlc3VsdCkgPyByZXN1bHQgOiBub29wO1xuXHRcdFx0fVxuXHRcdH07XG5cdFx0Y29uc3QgdW5zdWJzY3JpYmVycyA9IHN0b3Jlc19hcnJheS5tYXAoKHN0b3JlLCBpKSA9PlxuXHRcdFx0c3Vic2NyaWJlKFxuXHRcdFx0XHRzdG9yZSxcblx0XHRcdFx0KHZhbHVlKSA9PiB7XG5cdFx0XHRcdFx0dmFsdWVzW2ldID0gdmFsdWU7XG5cdFx0XHRcdFx0cGVuZGluZyAmPSB+KDEgPDwgaSk7XG5cdFx0XHRcdFx0aWYgKHN0YXJ0ZWQpIHtcblx0XHRcdFx0XHRcdHN5bmMoKTtcblx0XHRcdFx0XHR9XG5cdFx0XHRcdH0sXG5cdFx0XHRcdCgpID0+IHtcblx0XHRcdFx0XHRwZW5kaW5nIHw9IDEgPDwgaTtcblx0XHRcdFx0fVxuXHRcdFx0KVxuXHRcdCk7XG5cdFx0c3RhcnRlZCA9IHRydWU7XG5cdFx0c3luYygpO1xuXHRcdHJldHVybiBmdW5jdGlvbiBzdG9wKCkge1xuXHRcdFx0cnVuX2FsbCh1bnN1YnNjcmliZXJzKTtcblx0XHRcdGNsZWFudXAoKTtcblx0XHRcdC8vIFdlIG5lZWQgdG8gc2V0IHRoaXMgdG8gZmFsc2UgYmVjYXVzZSBjYWxsYmFja3MgY2FuIHN0aWxsIGhhcHBlbiBkZXNwaXRlIGhhdmluZyB1bnN1YnNjcmliZWQ6XG5cdFx0XHQvLyBDYWxsYmFja3MgbWlnaHQgYWxyZWFkeSBiZSBwbGFjZWQgaW4gdGhlIHF1ZXVlIHdoaWNoIGRvZXNuJ3Qga25vdyBpdCBzaG91bGQgbm8gbG9uZ2VyXG5cdFx0XHQvLyBpbnZva2UgdGhpcyBkZXJpdmVkIHN0b3JlLlxuXHRcdFx0c3RhcnRlZCA9IGZhbHNlO1xuXHRcdH07XG5cdH0pO1xufVxuXG4vKipcbiAqIFRha2VzIGEgc3RvcmUgYW5kIHJldHVybnMgYSBuZXcgb25lIGRlcml2ZWQgZnJvbSB0aGUgb2xkIG9uZSB0aGF0IGlzIHJlYWRhYmxlLlxuICpcbiAqIGh0dHBzOi8vc3ZlbHRlLmRldi9kb2NzL3N2ZWx0ZS1zdG9yZSNyZWFkb25seVxuICogQHRlbXBsYXRlIFRcbiAqIEBwYXJhbSB7aW1wb3J0KCcuL3B1YmxpYy5qcycpLlJlYWRhYmxlPFQ+fSBzdG9yZSAgLSBzdG9yZSB0byBtYWtlIHJlYWRvbmx5XG4gKiBAcmV0dXJucyB7aW1wb3J0KCcuL3B1YmxpYy5qcycpLlJlYWRhYmxlPFQ+fVxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVhZG9ubHkoc3RvcmUpIHtcblx0cmV0dXJuIHtcblx0XHRzdWJzY3JpYmU6IHN0b3JlLnN1YnNjcmliZS5iaW5kKHN0b3JlKVxuXHR9O1xufVxuXG5leHBvcnQgeyBnZXRfc3RvcmVfdmFsdWUgYXMgZ2V0IH07XG4iLCAiaW1wb3J0IHR5cGUgeyBNb21lbnQgfSBmcm9tICdtb21lbnQnXG5pbXBvcnQgeyBQcmlvcml0eSwgVGFza1JlZ3VsYXJFeHByZXNzaW9ucyB9IGZyb20gJy4vVGFza01vZGVscydcbmltcG9ydCB0eXBlIHsgVGFza0RldGFpbHMsIFRhc2tEZXNlcmlhbGl6ZXIgfSBmcm9tICcuJ1xuaW1wb3J0IHsgZXh0cmFjdEhhc2h0YWdzIH0gZnJvbSAndXRpbHMnXG5pbXBvcnQgeyB0b0lubGluZUZpZWxkUmVnZXggfSBmcm9tICd1dGlscydcblxuLyogSW50ZXJmYWNlIGRlc2NyaWJpbmcgdGhlIHN5bWJvbHMgdGhhdCB7QGxpbmsgRGVmYXVsdFRhc2tTZXJpYWxpemVyfVxuICogdXNlcyB0byBzZXJpYWxpemUgYW5kIGRlc2VyaWFsaXplIHRhc2tzLlxuICpcbiAqIEBleHBvcnRcbiAqIEBpbnRlcmZhY2UgRGVmYXVsdFRhc2tTZXJpYWxpemVyU3ltYm9sc1xuICovXG5leHBvcnQgaW50ZXJmYWNlIERlZmF1bHRUYXNrU2VyaWFsaXplclN5bWJvbHMge1xuICAgIC8vIE5FV19UQVNLX0ZJRUxEX0VESVRfUkVRVUlSRURcbiAgICByZWFkb25seSBwcmlvcml0eVN5bWJvbHM6IHtcbiAgICAgICAgSGlnaGVzdDogc3RyaW5nXG4gICAgICAgIEhpZ2g6IHN0cmluZ1xuICAgICAgICBNZWRpdW06IHN0cmluZ1xuICAgICAgICBMb3c6IHN0cmluZ1xuICAgICAgICBMb3dlc3Q6IHN0cmluZ1xuICAgICAgICBOb25lOiBzdHJpbmdcbiAgICB9XG4gICAgcmVhZG9ubHkgc3RhcnREYXRlU3ltYm9sOiBzdHJpbmdcbiAgICByZWFkb25seSBjcmVhdGVkRGF0ZVN5bWJvbDogc3RyaW5nXG4gICAgcmVhZG9ubHkgc2NoZWR1bGVkRGF0ZVN5bWJvbDogc3RyaW5nXG4gICAgcmVhZG9ubHkgZHVlRGF0ZVN5bWJvbDogc3RyaW5nXG4gICAgcmVhZG9ubHkgZG9uZURhdGVTeW1ib2w6IHN0cmluZ1xuICAgIHJlYWRvbmx5IGNhbmNlbGxlZERhdGVTeW1ib2w6IHN0cmluZ1xuICAgIHJlYWRvbmx5IHJlY3VycmVuY2VTeW1ib2w6IHN0cmluZ1xuICAgIHJlYWRvbmx5IHBvbW9kb3Jvc1N5bWJvbDogc3RyaW5nXG4gICAgcmVhZG9ubHkgVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9uczoge1xuICAgICAgICBwcmlvcml0eVJlZ2V4OiBSZWdFeHBcbiAgICAgICAgc3RhcnREYXRlUmVnZXg6IFJlZ0V4cFxuICAgICAgICBjcmVhdGVkRGF0ZVJlZ2V4OiBSZWdFeHBcbiAgICAgICAgc2NoZWR1bGVkRGF0ZVJlZ2V4OiBSZWdFeHBcbiAgICAgICAgZHVlRGF0ZVJlZ2V4OiBSZWdFeHBcbiAgICAgICAgZG9uZURhdGVSZWdleDogUmVnRXhwXG4gICAgICAgIGNhbmNlbGxlZERhdGVSZWdleDogUmVnRXhwXG4gICAgICAgIHJlY3VycmVuY2VSZWdleDogUmVnRXhwXG4gICAgICAgIHBvbW9kb3Jvc1JlZ2V4OiBSZWdFeHBcbiAgICB9XG59XG5cbi8qKlxuICogQSBzeW1ib2wgbWFwIGZvciBvYnNpZGlhbi10YXNrJ3MgZGVmYXVsdCB0YXNrIHN0eWxlLlxuICogVXNlcyBlbW9qaXMgdG8gY29uY2lzZWx5IGNvbnZleSBtZWFuaW5nXG4gKi9cbmV4cG9ydCBjb25zdCBERUZBVUxUX1NZTUJPTFM6IERlZmF1bHRUYXNrU2VyaWFsaXplclN5bWJvbHMgPSB7XG4gICAgLy8gTkVXX1RBU0tfRklFTERfRURJVF9SRVFVSVJFRFxuICAgIHByaW9yaXR5U3ltYm9sczoge1xuICAgICAgICBIaWdoZXN0OiAnXHVEODNEXHVERDNBJyxcbiAgICAgICAgSGlnaDogJ1x1MjNFQicsXG4gICAgICAgIE1lZGl1bTogJ1x1RDgzRFx1REQzQycsXG4gICAgICAgIExvdzogJ1x1RDgzRFx1REQzRCcsXG4gICAgICAgIExvd2VzdDogJ1x1MjNFQycsXG4gICAgICAgIE5vbmU6ICcnLFxuICAgIH0sXG4gICAgc3RhcnREYXRlU3ltYm9sOiAnXHVEODNEXHVERUVCJyxcbiAgICBjcmVhdGVkRGF0ZVN5bWJvbDogJ1x1Mjc5NScsXG4gICAgc2NoZWR1bGVkRGF0ZVN5bWJvbDogJ1x1MjNGMycsXG4gICAgZHVlRGF0ZVN5bWJvbDogJ1x1RDgzRFx1RENDNScsXG4gICAgZG9uZURhdGVTeW1ib2w6ICdcdTI3MDUnLFxuICAgIGNhbmNlbGxlZERhdGVTeW1ib2w6ICdcdTI3NEMnLFxuICAgIHJlY3VycmVuY2VTeW1ib2w6ICdcdUQ4M0RcdUREMDEnLFxuICAgIHBvbW9kb3Jvc1N5bWJvbDogJ1x1RDgzQ1x1REY0NTo6JyxcbiAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zOiB7XG4gICAgICAgIC8vIFRoZSBmb2xsb3dpbmcgcmVnZXgncyBlbmQgd2l0aCBgJGAgYmVjYXVzZSB0aGV5IHdpbGwgYmUgbWF0Y2hlZCBhbmRcbiAgICAgICAgLy8gcmVtb3ZlZCBmcm9tIHRoZSBlbmQgdW50aWwgbm9uZSBhcmUgbGVmdC5cbiAgICAgICAgcHJpb3JpdHlSZWdleDogLyhbXHVEODNEXHVERDNBXHUyM0VCXHVEODNEXHVERDNDXHVEODNEXHVERDNEXHUyM0VDXSkkL3UsXG4gICAgICAgIHN0YXJ0RGF0ZVJlZ2V4OiAvXHVEODNEXHVERUVCICooXFxkezR9LVxcZHsyfS1cXGR7Mn0pJC91LFxuICAgICAgICBjcmVhdGVkRGF0ZVJlZ2V4OiAvXHUyNzk1ICooXFxkezR9LVxcZHsyfS1cXGR7Mn0pJC91LFxuICAgICAgICBzY2hlZHVsZWREYXRlUmVnZXg6IC9bXHUyM0YzXHUyMzFCXSAqKFxcZHs0fS1cXGR7Mn0tXFxkezJ9KSQvdSxcbiAgICAgICAgZHVlRGF0ZVJlZ2V4OiAvW1x1RDgzRFx1RENDNVx1RDgzRFx1RENDNlx1RDgzRFx1REREM10gKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkkL3UsXG4gICAgICAgIGRvbmVEYXRlUmVnZXg6IC9cdTI3MDUgKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkkL3UsXG4gICAgICAgIGNhbmNlbGxlZERhdGVSZWdleDogL1x1Mjc0QyAqKFxcZHs0fS1cXGR7Mn0tXFxkezJ9KSQvdSxcbiAgICAgICAgcmVjdXJyZW5jZVJlZ2V4OiAvXHVEODNEXHVERDAxID8oW2EtekEtWjAtOSwgIV0rKSQvaXUsXG4gICAgICAgIHBvbW9kb3Jvc1JlZ2V4OiB0b0lubGluZUZpZWxkUmVnZXgoL1x1RDgzQ1x1REY0NTo6ICooXFxkKiAqXFwvPyAqXFxkKikvKSxcbiAgICB9LFxufSBhcyBjb25zdFxuXG5leHBvcnQgY2xhc3MgRGVmYXVsdFRhc2tTZXJpYWxpemVyIGltcGxlbWVudHMgVGFza0Rlc2VyaWFsaXplciB7XG4gICAgY29uc3RydWN0b3IocHVibGljIHJlYWRvbmx5IHN5bWJvbHM6IERlZmF1bHRUYXNrU2VyaWFsaXplclN5bWJvbHMpIHt9XG5cbiAgICAvKipcbiAgICAgKiBHaXZlbiB0aGUgc3RyaW5nIGNhcHR1cmVkIGluIHRoZSBmaXJzdCBjYXB0dXJlIGdyb3VwIG9mXG4gICAgICogICAge0BsaW5rIERlZmF1bHRUYXNrU2VyaWFsaXplclN5bWJvbHMuVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5wcmlvcml0eVJlZ2V4fSxcbiAgICAgKiAgICByZXR1cm5zIHRoZSBjb3JyZXNwb25kaW5nIFByaW9yaXR5IGxldmVsLlxuICAgICAqXG4gICAgICogQHBhcmFtIHAgU3RyaW5nIGNhcHR1cmVkIGJ5IHByaW9yaXR5UmVnZXhcbiAgICAgKiBAcmV0dXJucyBDb3JyZXNwb25kaW5nIHByaW9yaXR5IGlmIHBhcnNpbmcgd2FzIHN1Y2Nlc3NmdWwsIG90aGVyd2lzZSB7QGxpbmsgUHJpb3JpdHkuTm9uZX1cbiAgICAgKi9cbiAgICBwcm90ZWN0ZWQgcGFyc2VQcmlvcml0eShwOiBzdHJpbmcpOiBQcmlvcml0eSB7XG4gICAgICAgIGNvbnN0IHsgcHJpb3JpdHlTeW1ib2xzIH0gPSB0aGlzLnN5bWJvbHNcbiAgICAgICAgc3dpdGNoIChwKSB7XG4gICAgICAgICAgICBjYXNlIHByaW9yaXR5U3ltYm9scy5Mb3dlc3Q6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFByaW9yaXR5Lkxvd2VzdFxuICAgICAgICAgICAgY2FzZSBwcmlvcml0eVN5bWJvbHMuTG93OlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5Mb3dcbiAgICAgICAgICAgIGNhc2UgcHJpb3JpdHlTeW1ib2xzLk1lZGl1bTpcbiAgICAgICAgICAgICAgICByZXR1cm4gUHJpb3JpdHkuTWVkaXVtXG4gICAgICAgICAgICBjYXNlIHByaW9yaXR5U3ltYm9scy5IaWdoOlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5IaWdoXG4gICAgICAgICAgICBjYXNlIHByaW9yaXR5U3ltYm9scy5IaWdoZXN0OlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5IaWdoZXN0XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5Ob25lXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKiBQYXJzZSBUYXNrRGV0YWlscyBmcm9tIHRoZSB0ZXh0dWFsIGRlc2NyaXB0aW9uIG9mIGEge0BsaW5rIFRhc2t9XG4gICAgICpcbiAgICAgKiBAcGFyYW0gbGluZSBUaGUgc3RyaW5nIHRvIHBhcnNlXG4gICAgICpcbiAgICAgKiBAcmV0dXJuIHtUYXNrRGV0YWlsc31cbiAgICAgKi9cbiAgICBwdWJsaWMgZGVzZXJpYWxpemUobGluZTogc3RyaW5nKTogVGFza0RldGFpbHMge1xuICAgICAgICBjb25zdCB7IFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMgfSA9IHRoaXMuc3ltYm9sc1xuXG4gICAgICAgIC8vIEtlZXAgbWF0Y2hpbmcgYW5kIHJlbW92aW5nIHNwZWNpYWwgc3RyaW5ncyBmcm9tIHRoZSBlbmQgb2YgdGhlXG4gICAgICAgIC8vIGRlc2NyaXB0aW9uIGluIGFueSBvcmRlci4gVGhlIGxvb3Agc2hvdWxkIG9ubHkgcnVuIG9uY2UgaWYgdGhlXG4gICAgICAgIC8vIHN0cmluZ3MgYXJlIGluIHRoZSBleHBlY3RlZCBvcmRlciBhZnRlciB0aGUgZGVzY3JpcHRpb24uXG4gICAgICAgIC8vIE5FV19UQVNLX0ZJRUxEX0VESVRfUkVRVUlSRURcbiAgICAgICAgbGV0IG1hdGNoZWQ6IGJvb2xlYW5cbiAgICAgICAgbGV0IHByaW9yaXR5OiBQcmlvcml0eSA9IFByaW9yaXR5Lk5vbmVcbiAgICAgICAgbGV0IHN0YXJ0RGF0ZTogTW9tZW50IHwgbnVsbCA9IG51bGxcbiAgICAgICAgbGV0IHNjaGVkdWxlZERhdGU6IE1vbWVudCB8IG51bGwgPSBudWxsXG4gICAgICAgIGxldCBkdWVEYXRlOiBNb21lbnQgfCBudWxsID0gbnVsbFxuICAgICAgICBsZXQgZG9uZURhdGU6IE1vbWVudCB8IG51bGwgPSBudWxsXG4gICAgICAgIGxldCBjYW5jZWxsZWREYXRlOiBNb21lbnQgfCBudWxsID0gbnVsbFxuICAgICAgICBsZXQgY3JlYXRlZERhdGU6IE1vbWVudCB8IG51bGwgPSBudWxsXG4gICAgICAgIGxldCByZWN1cnJlbmNlUnVsZTogc3RyaW5nID0gJydcbiAgICAgICAgbGV0IHBvbW9kb3Jvczogc3RyaW5nID0gJydcbiAgICAgICAgLy8gVGFncyB0aGF0IGFyZSByZW1vdmVkIGZyb20gdGhlIGVuZCB3aGlsZSBwYXJzaW5nLCBidXQgd2Ugd2FudCB0byBhZGQgdGhlbSBiYWNrIGZvciBiZWluZyBwYXJ0IG9mIHRoZSBkZXNjcmlwdGlvbi5cbiAgICAgICAgLy8gSW4gdGhlIG9yaWdpbmFsIHRhc2sgZGVzY3JpcHRpb24gdGhleSBhcmUgcG9zc2libHkgbWl4ZWQgd2l0aCBvdGhlciBjb21wb25lbnRzXG4gICAgICAgIC8vIChlLmcuICN0YWcxIDxkdWUgZGF0ZT4gI3RhZzIpLCB0aGV5IGRvIG5vdCBoYXZlIHRvIGFsbCB0cmFpbCBhbGwgdGFzayBjb21wb25lbnRzLFxuICAgICAgICAvLyBidXQgZXZlbnR1YWxseSB3ZSB3YW50IHRvIHBhc3RlIHRoZW0gYmFjayB0byB0aGUgdGFzayBkZXNjcmlwdGlvbiBhdCB0aGUgZW5kXG4gICAgICAgIGxldCB0cmFpbGluZ1RhZ3MgPSAnJ1xuICAgICAgICAvLyBBZGQgYSBcIm1heCBydW5zXCIgZmFpbHNhZmUgdG8gbmV2ZXIgZW5kIGluIGFuIGVuZGxlc3MgbG9vcDpcbiAgICAgICAgY29uc3QgbWF4UnVucyA9IDIwXG4gICAgICAgIGxldCBydW5zID0gMFxuICAgICAgICBkbyB7XG4gICAgICAgICAgICAvLyBORVdfVEFTS19GSUVMRF9FRElUX1JFUVVJUkVEXG4gICAgICAgICAgICBtYXRjaGVkID0gZmFsc2VcblxuICAgICAgICAgICAgY29uc3QgcG9tb2Rvcm9zTWF0Y2ggPSBsaW5lLm1hdGNoKFxuICAgICAgICAgICAgICAgIFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMucG9tb2Rvcm9zUmVnZXgsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBpZiAocG9tb2Rvcm9zTWF0Y2ggIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBwb21vZG9yb3MgPSBwb21vZG9yb3NNYXRjaFsxXVxuICAgICAgICAgICAgICAgIGxpbmUgPSBsaW5lXG4gICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMucG9tb2Rvcm9zUmVnZXgsICcnKVxuICAgICAgICAgICAgICAgICAgICAudHJpbSgpXG4gICAgICAgICAgICAgICAgbWF0Y2hlZCA9IHRydWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgcHJpb3JpdHlNYXRjaCA9IGxpbmUubWF0Y2goXG4gICAgICAgICAgICAgICAgVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5wcmlvcml0eVJlZ2V4LFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgaWYgKHByaW9yaXR5TWF0Y2ggIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBwcmlvcml0eSA9IHRoaXMucGFyc2VQcmlvcml0eShwcmlvcml0eU1hdGNoWzFdKVxuICAgICAgICAgICAgICAgIGxpbmUgPSBsaW5lXG4gICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMucHJpb3JpdHlSZWdleCwgJycpXG4gICAgICAgICAgICAgICAgICAgIC50cmltKClcbiAgICAgICAgICAgICAgICBtYXRjaGVkID0gdHJ1ZVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBkb25lRGF0ZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmRvbmVEYXRlUmVnZXgsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBpZiAoZG9uZURhdGVNYXRjaCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGRvbmVEYXRlID0gd2luZG93Lm1vbWVudChcbiAgICAgICAgICAgICAgICAgICAgZG9uZURhdGVNYXRjaFsxXSxcbiAgICAgICAgICAgICAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5kYXRlRm9ybWF0LFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICBsaW5lID0gbGluZVxuICAgICAgICAgICAgICAgICAgICAucmVwbGFjZShUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmRvbmVEYXRlUmVnZXgsICcnKVxuICAgICAgICAgICAgICAgICAgICAudHJpbSgpXG4gICAgICAgICAgICAgICAgbWF0Y2hlZCA9IHRydWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgY2FuY2VsbGVkRGF0ZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmNhbmNlbGxlZERhdGVSZWdleCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGlmIChjYW5jZWxsZWREYXRlTWF0Y2ggIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBjYW5jZWxsZWREYXRlID0gd2luZG93Lm1vbWVudChcbiAgICAgICAgICAgICAgICAgICAgY2FuY2VsbGVkRGF0ZU1hdGNoWzFdLFxuICAgICAgICAgICAgICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmRhdGVGb3JtYXQsXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIGxpbmUgPSBsaW5lXG4gICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKFxuICAgICAgICAgICAgICAgICAgICAgICAgVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5jYW5jZWxsZWREYXRlUmVnZXgsXG4gICAgICAgICAgICAgICAgICAgICAgICAnJyxcbiAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAudHJpbSgpXG4gICAgICAgICAgICAgICAgbWF0Y2hlZCA9IHRydWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgZHVlRGF0ZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmR1ZURhdGVSZWdleCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGlmIChkdWVEYXRlTWF0Y2ggIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICBkdWVEYXRlID0gd2luZG93Lm1vbWVudChcbiAgICAgICAgICAgICAgICAgICAgZHVlRGF0ZU1hdGNoWzFdLFxuICAgICAgICAgICAgICAgICAgICBUYXNrUmVndWxhckV4cHJlc3Npb25zLmRhdGVGb3JtYXQsXG4gICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIGxpbmUgPSBsaW5lXG4gICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMuZHVlRGF0ZVJlZ2V4LCAnJylcbiAgICAgICAgICAgICAgICAgICAgLnRyaW0oKVxuICAgICAgICAgICAgICAgIG1hdGNoZWQgPSB0cnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IHNjaGVkdWxlZERhdGVNYXRjaCA9IGxpbmUubWF0Y2goXG4gICAgICAgICAgICAgICAgVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5zY2hlZHVsZWREYXRlUmVnZXgsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBpZiAoc2NoZWR1bGVkRGF0ZU1hdGNoICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgc2NoZWR1bGVkRGF0ZSA9IHdpbmRvdy5tb21lbnQoXG4gICAgICAgICAgICAgICAgICAgIHNjaGVkdWxlZERhdGVNYXRjaFsxXSxcbiAgICAgICAgICAgICAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5kYXRlRm9ybWF0LFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICBsaW5lID0gbGluZVxuICAgICAgICAgICAgICAgICAgICAucmVwbGFjZShcbiAgICAgICAgICAgICAgICAgICAgICAgIFRhc2tGb3JtYXRSZWd1bGFyRXhwcmVzc2lvbnMuc2NoZWR1bGVkRGF0ZVJlZ2V4LFxuICAgICAgICAgICAgICAgICAgICAgICAgJycsXG4gICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgLnRyaW0oKVxuICAgICAgICAgICAgICAgIG1hdGNoZWQgPSB0cnVlXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGNvbnN0IHN0YXJ0RGF0ZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLnN0YXJ0RGF0ZVJlZ2V4LFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgaWYgKHN0YXJ0RGF0ZU1hdGNoICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgc3RhcnREYXRlID0gd2luZG93Lm1vbWVudChcbiAgICAgICAgICAgICAgICAgICAgc3RhcnREYXRlTWF0Y2hbMV0sXG4gICAgICAgICAgICAgICAgICAgIFRhc2tSZWd1bGFyRXhwcmVzc2lvbnMuZGF0ZUZvcm1hdCxcbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgbGluZSA9IGxpbmVcbiAgICAgICAgICAgICAgICAgICAgLnJlcGxhY2UoVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5zdGFydERhdGVSZWdleCwgJycpXG4gICAgICAgICAgICAgICAgICAgIC50cmltKClcbiAgICAgICAgICAgICAgICBtYXRjaGVkID0gdHJ1ZVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBjcmVhdGVkRGF0ZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmNyZWF0ZWREYXRlUmVnZXgsXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBpZiAoY3JlYXRlZERhdGVNYXRjaCAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIGNyZWF0ZWREYXRlID0gd2luZG93Lm1vbWVudChcbiAgICAgICAgICAgICAgICAgICAgY3JlYXRlZERhdGVNYXRjaFsxXSxcbiAgICAgICAgICAgICAgICAgICAgVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5kYXRlRm9ybWF0LFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICBsaW5lID0gbGluZVxuICAgICAgICAgICAgICAgICAgICAucmVwbGFjZShUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLmNyZWF0ZWREYXRlUmVnZXgsICcnKVxuICAgICAgICAgICAgICAgICAgICAudHJpbSgpXG4gICAgICAgICAgICAgICAgbWF0Y2hlZCA9IHRydWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgcmVjdXJyZW5jZU1hdGNoID0gbGluZS5tYXRjaChcbiAgICAgICAgICAgICAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zLnJlY3VycmVuY2VSZWdleCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGlmIChyZWN1cnJlbmNlTWF0Y2ggIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAvLyBTYXZlIHRoZSByZWN1cnJlbmNlIHJ1bGUsIGJ1dCAqZG8gbm90IHBhcnNlIGl0IHlldCouXG4gICAgICAgICAgICAgICAgLy8gQ3JlYXRpbmcgdGhlIFJlY3VycmVuY2Ugb2JqZWN0IHJlcXVpcmVzIGEgcmVmZXJlbmNlIGRhdGUgKGUuZy4gYSBkdWUgZGF0ZSksXG4gICAgICAgICAgICAgICAgLy8gYW5kIGl0IG1pZ2h0IGFwcGVhciBpbiB0aGUgbmV4dCAoZWFybGllciBpbiB0aGUgbGluZSkgdG9rZW5zIHRvIHBhcnNlXG4gICAgICAgICAgICAgICAgcmVjdXJyZW5jZVJ1bGUgPSByZWN1cnJlbmNlTWF0Y2hbMV0udHJpbSgpXG4gICAgICAgICAgICAgICAgbGluZSA9IGxpbmVcbiAgICAgICAgICAgICAgICAgICAgLnJlcGxhY2UoVGFza0Zvcm1hdFJlZ3VsYXJFeHByZXNzaW9ucy5yZWN1cnJlbmNlUmVnZXgsICcnKVxuICAgICAgICAgICAgICAgICAgICAudHJpbSgpXG4gICAgICAgICAgICAgICAgbWF0Y2hlZCA9IHRydWVcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gTWF0Y2ggdGFncyBmcm9tIHRoZSBlbmQgdG8gYWxsb3cgdXNlcnMgdG8gbWl4IHRoZSB2YXJpb3VzIHRhc2sgY29tcG9uZW50cyB3aXRoXG4gICAgICAgICAgICAvLyB0YWdzLiBUaGVzZSB0YWdzIHdpbGwgYmUgYWRkZWQgYmFjayB0byB0aGUgZGVzY3JpcHRpb24gYmVsb3dcbiAgICAgICAgICAgIGNvbnN0IHRhZ3NNYXRjaCA9IGxpbmUubWF0Y2goVGFza1JlZ3VsYXJFeHByZXNzaW9ucy5oYXNoVGFnc0Zyb21FbmQpXG4gICAgICAgICAgICBpZiAodGFnc01hdGNoICE9IG51bGwpIHtcbiAgICAgICAgICAgICAgICBsaW5lID0gbGluZVxuICAgICAgICAgICAgICAgICAgICAucmVwbGFjZShUYXNrUmVndWxhckV4cHJlc3Npb25zLmhhc2hUYWdzRnJvbUVuZCwgJycpXG4gICAgICAgICAgICAgICAgICAgIC50cmltKClcbiAgICAgICAgICAgICAgICBtYXRjaGVkID0gdHJ1ZVxuICAgICAgICAgICAgICAgIGNvbnN0IHRhZ05hbWUgPSB0YWdzTWF0Y2hbMF0udHJpbSgpXG4gICAgICAgICAgICAgICAgLy8gQWRkaW5nIHRvIHRoZSBsZWZ0IGJlY2F1c2UgdGhlIG1hdGNoaW5nIGlzIGRvbmUgcmlnaHQtdG8tbGVmdFxuICAgICAgICAgICAgICAgIHRyYWlsaW5nVGFncyA9XG4gICAgICAgICAgICAgICAgICAgIHRyYWlsaW5nVGFncy5sZW5ndGggPiAwXG4gICAgICAgICAgICAgICAgICAgICAgICA/IFt0YWdOYW1lLCB0cmFpbGluZ1RhZ3NdLmpvaW4oJyAnKVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB0YWdOYW1lXG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJ1bnMrK1xuICAgICAgICB9IHdoaWxlIChtYXRjaGVkICYmIHJ1bnMgPD0gbWF4UnVucylcblxuICAgICAgICAvLyBBZGQgYmFjayBhbnkgdHJhaWxpbmcgdGFncyB0byB0aGUgZGVzY3JpcHRpb24uIFdlIHJlbW92ZWQgdGhlbSBzbyB3ZSBjYW4gcGFyc2UgdGhlIHJlc3Qgb2YgdGhlXG4gICAgICAgIC8vIGNvbXBvbmVudHMgYnV0IG5vdyB3ZSB3YW50IHRoZW0gYmFjay5cbiAgICAgICAgLy8gVGhlIGdvYWwgaXMgZm9yIGEgdGFzayBvZiB0aGVtIGZvcm0gJ0RvIHNvbWV0aGluZyAjdGFnMSAoZHVlKSB0b21vcnJvdyAjdGFnMiAoc3RhcnQpIHRvZGF5J1xuICAgICAgICAvLyB0byBhY3R1YWxseSBoYXZlIHRoZSBkZXNjcmlwdGlvbiAnRG8gc29tZXRoaW5nICN0YWcxICN0YWcyJ1xuICAgICAgICBpZiAodHJhaWxpbmdUYWdzLmxlbmd0aCA+IDApIGxpbmUgKz0gJyAnICsgdHJhaWxpbmdUYWdzXG5cbiAgICAgICAgLy8gTkVXX1RBU0tfRklFTERfRURJVF9SRVFVSVJFRFxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgZGVzY3JpcHRpb246IGxpbmUsXG4gICAgICAgICAgICBwcmlvcml0eSxcbiAgICAgICAgICAgIHN0YXJ0RGF0ZSxcbiAgICAgICAgICAgIGNyZWF0ZWREYXRlLFxuICAgICAgICAgICAgc2NoZWR1bGVkRGF0ZSxcbiAgICAgICAgICAgIGR1ZURhdGUsXG4gICAgICAgICAgICBkb25lRGF0ZSxcbiAgICAgICAgICAgIGNhbmNlbGxlZERhdGUsXG4gICAgICAgICAgICByZWN1cnJlbmNlUnVsZSxcbiAgICAgICAgICAgIHBvbW9kb3JvcyxcbiAgICAgICAgICAgIHRhZ3M6IGV4dHJhY3RIYXNodGFncyhsaW5lKSxcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyBEZWZhdWx0VGFza1NlcmlhbGl6ZXIgfSBmcm9tICcuL0RlZmF1bHRUYXNrU2VyaWFsaXplcidcbmltcG9ydCB7IFByaW9yaXR5IH0gZnJvbSAnLi9UYXNrTW9kZWxzJ1xuaW1wb3J0IHsgdG9JbmxpbmVGaWVsZFJlZ2V4IH0gZnJvbSAndXRpbHMnXG5cbi8qKlxuICogQSBzeW1ib2wgbWFwIHRoYXQgY29ycmVzcG9uZHMgdG8gYSB0YXNrIGZvcm1hdCB0aGF0IHN0cml2ZXMgdG8gYmUgY29tcGF0aWJsZSB3aXRoXG4gKiAgIFtEYXRhdmlld117QGxpbmsgaHR0cHM6Ly9naXRodWIuY29tL2JsYWNrc21pdGhndS9vYnNpZGlhbi1kYXRhdmlld31cbiAqL1xuZXhwb3J0IGNvbnN0IERBVEFWSUVXX1NZTUJPTFMgPSB7XG4gICAgLy8gTkVXX1RBU0tfRklFTERfRURJVF9SRVFVSVJFRFxuICAgIHByaW9yaXR5U3ltYm9sczoge1xuICAgICAgICBIaWdoZXN0OiAncHJpb3JpdHk6OiBoaWdoZXN0JyxcbiAgICAgICAgSGlnaDogJ3ByaW9yaXR5OjogaGlnaCcsXG4gICAgICAgIE1lZGl1bTogJ3ByaW9yaXR5OjogbWVkaXVtJyxcbiAgICAgICAgTG93OiAncHJpb3JpdHk6OiBsb3cnLFxuICAgICAgICBMb3dlc3Q6ICdwcmlvcml0eTo6IGxvd2VzdCcsXG4gICAgICAgIE5vbmU6ICcnLFxuICAgIH0sXG4gICAgc3RhcnREYXRlU3ltYm9sOiAnc3RhcnQ6OicsXG4gICAgY3JlYXRlZERhdGVTeW1ib2w6ICdjcmVhdGVkOjonLFxuICAgIHNjaGVkdWxlZERhdGVTeW1ib2w6ICdzY2hlZHVsZWQ6OicsXG4gICAgZHVlRGF0ZVN5bWJvbDogJ2R1ZTo6JyxcbiAgICBkb25lRGF0ZVN5bWJvbDogJ2NvbXBsZXRpb246OicsXG4gICAgY2FuY2VsbGVkRGF0ZVN5bWJvbDogJ2NhbmNlbGxlZDo6JyxcbiAgICByZWN1cnJlbmNlU3ltYm9sOiAncmVwZWF0OjonLFxuICAgIHBvbW9kb3Jvc1N5bWJvbDogJ1x1RDgzQ1x1REY0NTo6JyxcbiAgICBUYXNrRm9ybWF0UmVndWxhckV4cHJlc3Npb25zOiB7XG4gICAgICAgIHByaW9yaXR5UmVnZXg6IHRvSW5saW5lRmllbGRSZWdleChcbiAgICAgICAgICAgIC9wcmlvcml0eTo6ICooaGlnaGVzdHxoaWdofG1lZGl1bXxsb3d8bG93ZXN0KS8sXG4gICAgICAgICksXG4gICAgICAgIHN0YXJ0RGF0ZVJlZ2V4OiB0b0lubGluZUZpZWxkUmVnZXgoL3N0YXJ0OjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvKSxcbiAgICAgICAgY3JlYXRlZERhdGVSZWdleDogdG9JbmxpbmVGaWVsZFJlZ2V4KC9jcmVhdGVkOjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvKSxcbiAgICAgICAgc2NoZWR1bGVkRGF0ZVJlZ2V4OiB0b0lubGluZUZpZWxkUmVnZXgoXG4gICAgICAgICAgICAvc2NoZWR1bGVkOjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvLFxuICAgICAgICApLFxuICAgICAgICBkdWVEYXRlUmVnZXg6IHRvSW5saW5lRmllbGRSZWdleCgvZHVlOjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvKSxcbiAgICAgICAgZG9uZURhdGVSZWdleDogdG9JbmxpbmVGaWVsZFJlZ2V4KC9jb21wbGV0aW9uOjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvKSxcbiAgICAgICAgY2FuY2VsbGVkRGF0ZVJlZ2V4OiB0b0lubGluZUZpZWxkUmVnZXgoXG4gICAgICAgICAgICAvY2FuY2VsbGVkOjogKihcXGR7NH0tXFxkezJ9LVxcZHsyfSkvLFxuICAgICAgICApLFxuICAgICAgICByZWN1cnJlbmNlUmVnZXg6IHRvSW5saW5lRmllbGRSZWdleCgvcmVwZWF0OjogKihbYS16QS1aMC05LCAhXSspLyksXG4gICAgICAgIHBvbW9kb3Jvc1JlZ2V4OiB0b0lubGluZUZpZWxkUmVnZXgoL1x1RDgzQ1x1REY0NTo6ICooXFxkKiAqXFwvPyAqXFxkKikvKSxcbiAgICB9LFxufSBhcyBjb25zdFxuXG4vKipcbiAqIEEge0BsaW5rIFRhc2tTZXJpYWxpemVyfSB0aGF0IHRoYXQgcmVhZHMgYW5kIHdyaXRlcyB0YXNrcyBjb21wYXRpYmxlIHdpdGhcbiAqICAgW0RhdGF2aWV3XXtAbGluayBodHRwczovL2dpdGh1Yi5jb20vYmxhY2tzbWl0aGd1L29ic2lkaWFuLWRhdGF2aWV3fVxuICovXG5leHBvcnQgY2xhc3MgRGF0YXZpZXdUYXNrU2VyaWFsaXplciBleHRlbmRzIERlZmF1bHRUYXNrU2VyaWFsaXplciB7XG4gICAgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHN1cGVyKERBVEFWSUVXX1NZTUJPTFMpXG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIHBhcnNlUHJpb3JpdHkocDogc3RyaW5nKTogUHJpb3JpdHkge1xuICAgICAgICBzd2l0Y2ggKHApIHtcbiAgICAgICAgICAgIGNhc2UgJ2hpZ2hlc3QnOlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5IaWdoZXN0XG4gICAgICAgICAgICBjYXNlICdoaWdoJzpcbiAgICAgICAgICAgICAgICByZXR1cm4gUHJpb3JpdHkuSGlnaFxuICAgICAgICAgICAgY2FzZSAnbWVkaXVtJzpcbiAgICAgICAgICAgICAgICByZXR1cm4gUHJpb3JpdHkuTWVkaXVtXG4gICAgICAgICAgICBjYXNlICdsb3cnOlxuICAgICAgICAgICAgICAgIHJldHVybiBQcmlvcml0eS5Mb3dcbiAgICAgICAgICAgIGNhc2UgJ2xvd2VzdCc6XG4gICAgICAgICAgICAgICAgcmV0dXJuIFByaW9yaXR5Lkxvd2VzdFxuICAgICAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgICAgICByZXR1cm4gUHJpb3JpdHkuTm9uZVxuICAgICAgICB9XG4gICAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgVGFza0Zvcm1hdCB9IGZyb20gJ1NldHRpbmdzJ1xuaW1wb3J0IHsgRGF0YXZpZXdUYXNrU2VyaWFsaXplciB9IGZyb20gJy4vRGF0YXZpZXdUYXNrU2VyaWFsaXplcidcbmltcG9ydCB7IERlZmF1bHRUYXNrU2VyaWFsaXplciwgREVGQVVMVF9TWU1CT0xTIH0gZnJvbSAnLi9EZWZhdWx0VGFza1NlcmlhbGl6ZXInXG5pbXBvcnQgdHlwZSB7IE1vbWVudCB9IGZyb20gJ21vbWVudCdcbi8qKlxuICogQSBzdWJzZXQgb2YgZmllbGRzIG9mIHtAbGluayBUYXNrfSB0aGF0IGNhbiBiZSBwYXJzZWQgZnJvbSB0aGUgdGV4dHVhbFxuICogZGVzY3JpcHRpb24gb2YgdGhhdCBUYXNrLlxuICpcbiAqIEFsbCBmaWVsZHMgYXJlIHdyaXRlYWJsZSBmb3IgY29udmVuaWVuY2UuXG4gKi9cbmV4cG9ydCB0eXBlIFRhc2tEZXRhaWxzID0ge1xuICAgIGRlc2NyaXB0aW9uOiBzdHJpbmdcbiAgICBwcmlvcml0eTogc3RyaW5nXG4gICAgc3RhcnREYXRlOiBNb21lbnQgfCBudWxsXG4gICAgY3JlYXRlZERhdGU6IE1vbWVudCB8IG51bGxcbiAgICBzY2hlZHVsZWREYXRlOiBNb21lbnQgfCBudWxsXG4gICAgZHVlRGF0ZTogTW9tZW50IHwgbnVsbFxuICAgIGRvbmVEYXRlOiBNb21lbnQgfCBudWxsXG4gICAgY2FuY2VsbGVkRGF0ZTogTW9tZW50IHwgbnVsbFxuICAgIHJlY3VycmVuY2VSdWxlOiBzdHJpbmdcbiAgICBwb21vZG9yb3M6IHN0cmluZ1xuICAgIHRhZ3M6IHN0cmluZ1tdXG59XG5cbi8qKlxuICogQW4gYWJzdHJhY3Rpb24gdGhhdCBtYW5hZ2VzIGhvdyBhIHtAbGluayBUYXNrfSBpcyByZWFkIGZyb20gYW5kIHdyaXR0ZW5cbiAqIHRvIGEgZmlsZS5cbiAqXG4gKiBBIHtAbGluayBUYXNrRGVzZXJpYWxpemVyfSBpcyBvbmx5IHJlc3BvbnNpYmxlIGZvciB0aGUgc2luZ2xlIGxpbmUgb2YgdGV4dCB0aGF0IGZvbGxvd3NcbiAqIGFmdGVyIHRoZSBjaGVja2JveDpcbiAqXG4gKiAgICAgICAgLSBbIF0gVGhpcyBpcyBhIHRhc2sgZGVzY3JpcHRpb25cbiAqICAgICAgICAgICAgICB+fn5+fn5+fn5+fn5+fn5+fn5+fn5+fn5+flxuICpcbiAqIHtAbGluayBUYXNrRGVzZXJpYWxpemVyfSBpcyBub3QgcmVzcG9uc2libGUgZm9yOlxuICpcbiAqICAgICAgICAtIFJldHJpZXZpbmcgYW5kIHNldHRpbmcgYSBmYWxsYmFjayBzY2hlZHVsZWQgZGF0ZSAoZG9uZSBpbiB7QGxpbmsgVGFzay5mcm9tTGluZX0pXG4gKlxuICogQGV4cG9ydHNcbiAqIEBpbnRlcmZhY2UgVGFza1NlcmlhbGl6ZXJcbiAqL1xuZXhwb3J0IGludGVyZmFjZSBUYXNrRGVzZXJpYWxpemVyIHtcbiAgICAvKipcbiAgICAgKiBQYXJzZXMgdGFzayBkZXRhaWxzIGZyb20gdGhlIHN0cmluZyByZXByZXNlbnRhdGlvbiBvZiBhIHRhc2tcbiAgICAgKlxuICAgICAqIEBwYXJhbSBsaW5lIFRoZSBzaW5nbGUgbGluZSBvZiB0ZXh0IHRvIHBhcnNlXG4gICAgICogQHJldHVybnMge1Rhc2tEZXRhaWxzfSBEZXRhaWxzIHBhcnNlZCBmcm9tIHtAbGluayBsaW5lfVxuICAgICAqL1xuICAgIGRlc2VyaWFsaXplKGxpbmU6IHN0cmluZyk6IFRhc2tEZXRhaWxzXG59XG5cbmV4cG9ydCB7IERlZmF1bHRUYXNrU2VyaWFsaXplciwgREVGQVVMVF9TWU1CT0xTIH0gZnJvbSAnLi9EZWZhdWx0VGFza1NlcmlhbGl6ZXInXG5leHBvcnQgeyBEYXRhdmlld1Rhc2tTZXJpYWxpemVyIH0gZnJvbSAnLi9EYXRhdmlld1Rhc2tTZXJpYWxpemVyJ1xuXG5leHBvcnQgY29uc3QgUE9NT0RPUk9fUkVHRVggPSBuZXcgUmVnRXhwKFxuICAgICcoPzooPz1bXlxcXFxdXStcXFxcXSlcXFxcW3woPz1bXildK1xcXFwpKVxcXFwoKSAqXHVEODNDXHVERjQ1OjogKihcXFxcZCogKlxcXFwvPyAqXFxcXGQqKSAqWylcXFxcXV0oPzogKiwpPycsXG4pXG5cbmV4cG9ydCBjb25zdCBERVNFUklBTElaRVJTOiBSZWNvcmQ8VGFza0Zvcm1hdCwgVGFza0Rlc2VyaWFsaXplcj4gPSB7XG4gICAgVEFTS1M6IG5ldyBEZWZhdWx0VGFza1NlcmlhbGl6ZXIoREVGQVVMVF9TWU1CT0xTKSxcbiAgICBEQVRBVklFVzogbmV3IERhdGF2aWV3VGFza1NlcmlhbGl6ZXIoKSxcbn1cbiIsICJpbXBvcnQgUG9tb2Rvcm9UaW1lclBsdWdpbiBmcm9tICdtYWluJ1xuaW1wb3J0IHsgdHlwZSBDYWNoZWRNZXRhZGF0YSwgdHlwZSBURmlsZSwgdHlwZSBBcHAgfSBmcm9tICdvYnNpZGlhbidcbmltcG9ydCB7IGV4dHJhY3RUYXNrQ29tcG9uZW50cyB9IGZyb20gJ3V0aWxzJ1xuaW1wb3J0IHsgd3JpdGFibGUsIGRlcml2ZWQsIHR5cGUgUmVhZGFibGUsIHR5cGUgV3JpdGFibGUgfSBmcm9tICdzdmVsdGUvc3RvcmUnXG5cbmltcG9ydCB0eXBlIHsgVGFza0Zvcm1hdCB9IGZyb20gJ1NldHRpbmdzJ1xuaW1wb3J0IHR5cGUgeyBVbnN1YnNjcmliZXIgfSBmcm9tICdzdmVsdGUvbW90aW9uJ1xuaW1wb3J0IHsgREVTRVJJQUxJWkVSUyB9IGZyb20gJ3NlcmlhbGl6ZXInXG5cbmV4cG9ydCB0eXBlIFRhc2tJdGVtID0ge1xuICAgIHBhdGg6IHN0cmluZ1xuICAgIHRleHQ6IHN0cmluZ1xuICAgIGZpbGVOYW1lOiBzdHJpbmdcbiAgICBuYW1lOiBzdHJpbmdcbiAgICBzdGF0dXM6IHN0cmluZ1xuICAgIGJsb2NrTGluazogc3RyaW5nXG4gICAgY2hlY2tlZDogYm9vbGVhblxuICAgIGRvbmU6IHN0cmluZ1xuICAgIGR1ZTogc3RyaW5nXG4gICAgY3JlYXRlZDogc3RyaW5nXG4gICAgY2FuY2VsbGVkOiBzdHJpbmdcbiAgICBzY2hlZHVsZWQ6IHN0cmluZ1xuICAgIHN0YXJ0OiBzdHJpbmdcbiAgICBkZXNjcmlwdGlvbjogc3RyaW5nXG4gICAgcHJpb3JpdHk6IHN0cmluZ1xuICAgIHJlY3VycmVuY2U6IHN0cmluZ1xuICAgIGV4cGVjdGVkOiBudW1iZXJcbiAgICBhY3R1YWw6IG51bWJlclxuICAgIHRhZ3M6IHN0cmluZ1tdXG4gICAgbGluZTogbnVtYmVyXG59XG5cbmV4cG9ydCB0eXBlIFRhc2tTdG9yZSA9IHtcbiAgICBsaXN0OiBUYXNrSXRlbVtdXG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRhc2tzIGltcGxlbWVudHMgUmVhZGFibGU8VGFza1N0b3JlPiB7XG4gICAgcHJpdmF0ZSBwbHVnaW46IFBvbW9kb3JvVGltZXJQbHVnaW5cblxuICAgIHByaXZhdGUgX3N0b3JlOiBXcml0YWJsZTxUYXNrU3RvcmU+XG5cbiAgICBwdWJsaWMgc3Vic2NyaWJlXG5cbiAgICBwcml2YXRlIHVuc3Vic2NyaWJlcnM6IFVuc3Vic2NyaWJlcltdID0gW11cblxuICAgIHByaXZhdGUgc3RhdGU6IFRhc2tTdG9yZSA9IHtcbiAgICAgICAgbGlzdDogW10sXG4gICAgfVxuXG4gICAgcHVibGljIHN0YXRpYyBnZXREZXNlcmlhbGl6ZXIoZm9ybWF0OiBUYXNrRm9ybWF0KSB7XG4gICAgICAgIHJldHVybiBERVNFUklBTElaRVJTW2Zvcm1hdF1cbiAgICB9XG5cbiAgICBjb25zdHJ1Y3RvcihwbHVnaW46IFBvbW9kb3JvVGltZXJQbHVnaW4pIHtcbiAgICAgICAgdGhpcy5wbHVnaW4gPSBwbHVnaW5cblxuICAgICAgICB0aGlzLl9zdG9yZSA9IHdyaXRhYmxlKHRoaXMuc3RhdGUpXG5cbiAgICAgICAgdGhpcy51bnN1YnNjcmliZXJzLnB1c2goXG4gICAgICAgICAgICB0aGlzLl9zdG9yZS5zdWJzY3JpYmUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy5zdGF0ZSA9IHN0YXRlXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgKVxuXG4gICAgICAgIHRoaXMudW5zdWJzY3JpYmVycy5wdXNoKFxuICAgICAgICAgICAgZGVyaXZlZCh0aGlzLnBsdWdpbi50cmFja2VyISwgKCR0cmFja2VyKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuICR0cmFja2VyLmZpbGU/LnBhdGhcbiAgICAgICAgICAgIH0pLnN1YnNjcmliZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgbGV0IGZpbGUgPSB0aGlzLnBsdWdpbi50cmFja2VyPy5maWxlXG4gICAgICAgICAgICAgICAgaWYgKGZpbGUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5sb2FkRmlsZVRhc2tzKGZpbGUpXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5jbGVhclRhc2tzKClcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KSxcbiAgICAgICAgKVxuXG4gICAgICAgIHRoaXMuc3Vic2NyaWJlID0gdGhpcy5fc3RvcmUuc3Vic2NyaWJlXG5cbiAgICAgICAgdGhpcy5wbHVnaW4ucmVnaXN0ZXJFdmVudChcbiAgICAgICAgICAgIHBsdWdpbi5hcHAubWV0YWRhdGFDYWNoZS5vbihcbiAgICAgICAgICAgICAgICAnY2hhbmdlZCcsXG4gICAgICAgICAgICAgICAgKGZpbGU6IFRGaWxlLCBjb250ZW50OiBzdHJpbmcsIGNhY2hlOiBDYWNoZWRNZXRhZGF0YSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICBmaWxlLmV4dGVuc2lvbiA9PT0gJ21kJyAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgZmlsZSA9PSB0aGlzLnBsdWdpbi50cmFja2VyIS5maWxlXG4gICAgICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHRhc2tzID0gcmVzb2x2ZVRhc2tzKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLmdldFNldHRpbmdzKCkudGFza0Zvcm1hdCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaWxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRlbnQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FjaGUsXG4gICAgICAgICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLl9zdG9yZS51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUubGlzdCA9IHRhc2tzXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHN0YXRlXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuXG4gICAgICAgICAgICAgICAgICAgICAgICAvLyBzeW5jIGFjdGl2ZSB0YXNrXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAodGhpcy5wbHVnaW4udHJhY2tlcj8udGFzaz8uYmxvY2tMaW5rKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHRhc2sgPSB0YXNrcy5maW5kKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoaXRlbSkgPT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGl0ZW0uYmxvY2tMaW5rICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpdGVtLmJsb2NrTGluayA9PT1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnBsdWdpbi50cmFja2VyPy50YXNrPy5ibG9ja0xpbmssXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmICh0YXNrKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLnRyYWNrZXIuc3luYyh0YXNrKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICApLFxuICAgICAgICApXG4gICAgfVxuXG4gICAgcHVibGljIGxvYWRGaWxlVGFza3MoZmlsZTogVEZpbGUpIHtcbiAgICAgICAgaWYgKGZpbGUuZXh0ZW5zaW9uID09ICdtZCcpIHtcbiAgICAgICAgICAgIHRoaXMucGx1Z2luLmFwcC52YXVsdC5jYWNoZWRSZWFkKGZpbGUpLnRoZW4oKGMpID0+IHtcbiAgICAgICAgICAgICAgICBsZXQgdGFza3MgPSByZXNvbHZlVGFza3MoXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLmdldFNldHRpbmdzKCkudGFza0Zvcm1hdCxcbiAgICAgICAgICAgICAgICAgICAgZmlsZSxcbiAgICAgICAgICAgICAgICAgICAgYyxcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLm1ldGFkYXRhQ2FjaGUuZ2V0RmlsZUNhY2hlKGZpbGUpLFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICB0aGlzLl9zdG9yZS51cGRhdGUoKCkgPT4gKHtcbiAgICAgICAgICAgICAgICAgICAgbGlzdDogdGFza3MsXG4gICAgICAgICAgICAgICAgfSkpXG4gICAgICAgICAgICB9KVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5fc3RvcmUudXBkYXRlKCgpID0+ICh7XG4gICAgICAgICAgICAgICAgZmlsZSxcbiAgICAgICAgICAgICAgICBsaXN0OiBbXSxcbiAgICAgICAgICAgIH0pKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHVibGljIGNsZWFyVGFza3MoKSB7XG4gICAgICAgIHRoaXMuX3N0b3JlLnVwZGF0ZSgoKSA9PiAoe1xuICAgICAgICAgICAgbGlzdDogW10sXG4gICAgICAgIH0pKVxuICAgIH1cblxuICAgIHB1YmxpYyBkZXN0cm95KCkge1xuICAgICAgICBmb3IgKGxldCB1bnN1YiBvZiB0aGlzLnVuc3Vic2NyaWJlcnMpIHtcbiAgICAgICAgICAgIHVuc3ViKClcbiAgICAgICAgfVxuICAgIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVUYXNrcyhcbiAgICBmb3JtYXQ6IFRhc2tGb3JtYXQsXG4gICAgZmlsZTogVEZpbGUsXG4gICAgY29udGVudDogc3RyaW5nLFxuICAgIG1ldGFkYXRhOiBDYWNoZWRNZXRhZGF0YSB8IG51bGwsXG4pOiBUYXNrSXRlbVtdIHtcbiAgICBpZiAoIWNvbnRlbnQgfHwgIW1ldGFkYXRhKSB7XG4gICAgICAgIHJldHVybiBbXVxuICAgIH1cblxuICAgIGxldCBjYWNoZTogUmVjb3JkPG51bWJlciwgVGFza0l0ZW0+ID0ge31cbiAgICBjb25zdCBsaW5lcyA9IGNvbnRlbnQuc3BsaXQoJ1xcbicpXG4gICAgZm9yIChsZXQgcmF3RWxlbWVudCBvZiBtZXRhZGF0YS5saXN0SXRlbXMgfHwgW10pIHtcbiAgICAgICAgaWYgKHJhd0VsZW1lbnQudGFzaykge1xuICAgICAgICAgICAgbGV0IGxpbmVOciA9IHJhd0VsZW1lbnQucG9zaXRpb24uc3RhcnQubGluZVxuICAgICAgICAgICAgbGV0IGxpbmUgPSBsaW5lc1tsaW5lTnJdXG5cbiAgICAgICAgICAgIGNvbnN0IGNvbXBvbmVudHMgPSBleHRyYWN0VGFza0NvbXBvbmVudHMobGluZSlcbiAgICAgICAgICAgIGlmICghY29tcG9uZW50cykge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBsZXQgZGV0YWlsID0gREVTRVJJQUxJWkVSU1tmb3JtYXRdLmRlc2VyaWFsaXplKGNvbXBvbmVudHMuYm9keSlcblxuICAgICAgICAgICAgbGV0IFthY3R1YWwsIGV4cGVjdGVkXSA9IGRldGFpbC5wb21vZG9yb3Muc3BsaXQoJy8nKVxuXG4gICAgICAgICAgICBjb25zdCBkYXRlZm9ybWF0ID0gJ1lZWVktTU0tREQnXG4gICAgICAgICAgICBsZXQgaXRlbTogVGFza0l0ZW0gPSB7XG4gICAgICAgICAgICAgICAgdGV4dDogbGluZSxcbiAgICAgICAgICAgICAgICBwYXRoOiBmaWxlLnBhdGgsXG4gICAgICAgICAgICAgICAgZmlsZU5hbWU6IGZpbGUubmFtZSxcbiAgICAgICAgICAgICAgICBuYW1lOiBkZXRhaWwuZGVzY3JpcHRpb24sXG4gICAgICAgICAgICAgICAgc3RhdHVzOiBjb21wb25lbnRzLnN0YXR1cyxcbiAgICAgICAgICAgICAgICBibG9ja0xpbms6IGNvbXBvbmVudHMuYmxvY2tMaW5rLFxuICAgICAgICAgICAgICAgIGNoZWNrZWQ6IHJhd0VsZW1lbnQudGFzayAhPSAnJyAmJiByYXdFbGVtZW50LnRhc2sgIT0gJyAnLFxuICAgICAgICAgICAgICAgIGRlc2NyaXB0aW9uOiBkZXRhaWwuZGVzY3JpcHRpb24sXG4gICAgICAgICAgICAgICAgZG9uZTogZGV0YWlsLmRvbmVEYXRlPy5mb3JtYXQoZGF0ZWZvcm1hdCkgPz8gJycsXG4gICAgICAgICAgICAgICAgZHVlOiBkZXRhaWwuZHVlRGF0ZT8uZm9ybWF0KGRhdGVmb3JtYXQpID8/ICcnLFxuICAgICAgICAgICAgICAgIGNyZWF0ZWQ6IGRldGFpbC5jcmVhdGVkRGF0ZT8uZm9ybWF0KGRhdGVmb3JtYXQpID8/ICcnLFxuICAgICAgICAgICAgICAgIGNhbmNlbGxlZDogZGV0YWlsLmNhbmNlbGxlZERhdGU/LmZvcm1hdChkYXRlZm9ybWF0KSA/PyAnJyxcbiAgICAgICAgICAgICAgICBzY2hlZHVsZWQ6IGRldGFpbC5zY2hlZHVsZWREYXRlPy5mb3JtYXQoZGF0ZWZvcm1hdCkgPz8gJycsXG4gICAgICAgICAgICAgICAgc3RhcnQ6IGRldGFpbC5zdGFydERhdGU/LmZvcm1hdChkYXRlZm9ybWF0KSA/PyAnJyxcbiAgICAgICAgICAgICAgICBwcmlvcml0eTogZGV0YWlsLnByaW9yaXR5LFxuICAgICAgICAgICAgICAgIHJlY3VycmVuY2U6IGRldGFpbC5yZWN1cnJlbmNlUnVsZSxcbiAgICAgICAgICAgICAgICBleHBlY3RlZDogZXhwZWN0ZWQgPyBwYXJzZUludChleHBlY3RlZCkgOiAwLFxuICAgICAgICAgICAgICAgIGFjdHVhbDogYWN0dWFsID09PSAnJyA/IDAgOiBwYXJzZUludChhY3R1YWwpLFxuICAgICAgICAgICAgICAgIHRhZ3M6IGRldGFpbC50YWdzLFxuICAgICAgICAgICAgICAgIGxpbmU6IGxpbmVOcixcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY2FjaGVbbGluZU5yXSA9IGl0ZW1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBPYmplY3QudmFsdWVzKGNhY2hlKVxufVxuIiwgImltcG9ydCB0eXBlIFBvbW9kb3JvVGltZXJQbHVnaW4gZnJvbSAnbWFpbidcbmltcG9ydCB7IERyb3Bkb3duQ29tcG9uZW50IH0gZnJvbSAnb2JzaWRpYW4nXG5pbXBvcnQgeyBQbHVnaW5TZXR0aW5nVGFiLCBTZXR0aW5nLCBtb21lbnQgfSBmcm9tICdvYnNpZGlhbidcbmltcG9ydCB0eXBlIHsgVW5zdWJzY3JpYmVyIH0gZnJvbSAnc3ZlbHRlL21vdGlvbidcbmltcG9ydCB7IHdyaXRhYmxlLCB0eXBlIFdyaXRhYmxlIH0gZnJvbSAnc3ZlbHRlL3N0b3JlJ1xuaW1wb3J0IHtcbiAgICBhcHBIYXNEYWlseU5vdGVzUGx1Z2luTG9hZGVkLFxuICAgIGFwcEhhc1dlZWtseU5vdGVzUGx1Z2luTG9hZGVkLFxuICAgIGdldFRlbXBsYXRlcixcbn0gZnJvbSAndXRpbHMnXG5cbnR5cGUgTG9nRmlsZVR5cGUgPSAnREFJTFknIHwgJ1dFRUtMWScgfCAnRklMRScgfCAnTk9ORSdcbnR5cGUgTG9nTGV2ZWwgPSAnQUxMJyB8ICdXT1JLJyB8ICdCUkVBSydcbnR5cGUgTG9nRm9ybWF0ID0gJ1NJTVBMRScgfCAnVkVSQk9TRScgfCAnQ1VTVE9NJ1xuZXhwb3J0IHR5cGUgVGFza0Zvcm1hdCA9ICdUQVNLUycgfCAnREFUQVZJRVcnXG5cbmV4cG9ydCBpbnRlcmZhY2UgU2V0dGluZ3Mge1xuICAgIHdvcmtMZW46IG51bWJlclxuICAgIGJyZWFrTGVuOiBudW1iZXJcbiAgICBhdXRvc3RhcnQ6IGJvb2xlYW5cbiAgICBjb250aW51ZUFmdGVyWmVybzogYm9vbGVhblxuICAgIHVzZVN0YXR1c0JhclRpbWVyOiBib29sZWFuXG4gICAgbm90aWZpY2F0aW9uU291bmQ6IGJvb2xlYW5cbiAgICBlbmFibGVUYXNrVHJhY2tpbmc6IGJvb2xlYW5cbiAgICBzaG93VGFza1Byb2dyZXNzOiBib29sZWFuXG4gICAgY3VzdG9tU291bmQ6IHN0cmluZ1xuICAgIGxvZ0ZpbGU6IExvZ0ZpbGVUeXBlXG4gICAgbG9nRm9jdXNlZDogYm9vbGVhblxuICAgIGxvZ1BhdGg6IHN0cmluZ1xuICAgIGxvZ0xldmVsOiBMb2dMZXZlbFxuICAgIGxvZ1RlbXBsYXRlOiBzdHJpbmdcbiAgICBsb2dGb3JtYXQ6IExvZ0Zvcm1hdFxuICAgIHVzZVN5c3RlbU5vdGlmaWNhdGlvbjogYm9vbGVhblxuICAgIHRhc2tGb3JtYXQ6IFRhc2tGb3JtYXRcbiAgICBsb3dGcHM6IGJvb2xlYW5cbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUG9tb2Rvcm9TZXR0aW5ncyBleHRlbmRzIFBsdWdpblNldHRpbmdUYWIge1xuICAgIHN0YXRpYyByZWFkb25seSBERUZBVUxUX1NFVFRJTkdTOiBTZXR0aW5ncyA9IHtcbiAgICAgICAgd29ya0xlbjogMjUsXG4gICAgICAgIGJyZWFrTGVuOiA1LFxuICAgICAgICBhdXRvc3RhcnQ6IGZhbHNlLFxuICAgICAgICBjb250aW51ZUFmdGVyWmVybzogZmFsc2UsXG4gICAgICAgIHVzZVN0YXR1c0JhclRpbWVyOiBmYWxzZSxcbiAgICAgICAgbm90aWZpY2F0aW9uU291bmQ6IHRydWUsXG4gICAgICAgIGN1c3RvbVNvdW5kOiAnJyxcbiAgICAgICAgc2hvd1Rhc2tQcm9ncmVzczogdHJ1ZSxcbiAgICAgICAgZW5hYmxlVGFza1RyYWNraW5nOiBmYWxzZSxcbiAgICAgICAgbG9nRmlsZTogJ05PTkUnLFxuICAgICAgICBsb2dGb2N1c2VkOiBmYWxzZSxcbiAgICAgICAgbG9nUGF0aDogJycsXG4gICAgICAgIGxvZ0xldmVsOiAnQUxMJyxcbiAgICAgICAgbG9nVGVtcGxhdGU6ICcnLFxuICAgICAgICBsb2dGb3JtYXQ6ICdWRVJCT1NFJyxcbiAgICAgICAgdXNlU3lzdGVtTm90aWZpY2F0aW9uOiBmYWxzZSxcbiAgICAgICAgdGFza0Zvcm1hdDogJ1RBU0tTJyxcbiAgICAgICAgbG93RnBzOiBmYWxzZSxcbiAgICB9XG5cbiAgICBzdGF0aWMgc2V0dGluZ3M6IFdyaXRhYmxlPFNldHRpbmdzPiA9IHdyaXRhYmxlKFxuICAgICAgICBQb21vZG9yb1NldHRpbmdzLkRFRkFVTFRfU0VUVElOR1MsXG4gICAgKVxuXG4gICAgcHJpdmF0ZSBfc2V0dGluZ3M6IFNldHRpbmdzXG5cbiAgICBwcml2YXRlIHBsdWdpbjogUG9tb2Rvcm9UaW1lclBsdWdpblxuXG4gICAgcHJpdmF0ZSB1bnN1YnNjcmliZTogVW5zdWJzY3JpYmVyXG5cbiAgICBjb25zdHJ1Y3RvcihwbHVnaW46IFBvbW9kb3JvVGltZXJQbHVnaW4sIHNldHRpbmdzOiBTZXR0aW5ncykge1xuICAgICAgICBzdXBlcihwbHVnaW4uYXBwLCBwbHVnaW4pXG4gICAgICAgIHRoaXMucGx1Z2luID0gcGx1Z2luXG4gICAgICAgIHRoaXMuX3NldHRpbmdzID0geyAuLi5Qb21vZG9yb1NldHRpbmdzLkRFRkFVTFRfU0VUVElOR1MsIC4uLnNldHRpbmdzIH1cbiAgICAgICAgUG9tb2Rvcm9TZXR0aW5ncy5zZXR0aW5ncy5zZXQodGhpcy5fc2V0dGluZ3MpXG4gICAgICAgIHRoaXMudW5zdWJzY3JpYmUgPSBQb21vZG9yb1NldHRpbmdzLnNldHRpbmdzLnN1YnNjcmliZSgoc2V0dGluZ3MpID0+IHtcbiAgICAgICAgICAgIHRoaXMucGx1Z2luLnNhdmVEYXRhKHNldHRpbmdzKVxuICAgICAgICAgICAgdGhpcy5fc2V0dGluZ3MgPSBzZXR0aW5nc1xuICAgICAgICAgICAgdGhpcy5wbHVnaW4udGltZXI/LnNldHVwVGltZXIoKVxuICAgICAgICB9KVxuICAgIH1cblxuICAgIHB1YmxpYyBnZXRTZXR0aW5ncygpOiBTZXR0aW5ncyB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zZXR0aW5nc1xuICAgIH1cblxuICAgIHB1YmxpYyB1cGRhdGVTZXR0aW5ncyA9IChcbiAgICAgICAgbmV3U2V0dGluZ3M6IFBhcnRpYWw8U2V0dGluZ3M+LFxuICAgICAgICByZWZyZXNoVUk6IGJvb2xlYW4gPSBmYWxzZSxcbiAgICApID0+IHtcbiAgICAgICAgUG9tb2Rvcm9TZXR0aW5ncy5zZXR0aW5ncy51cGRhdGUoKHNldHRpbmdzKSA9PiB7XG4gICAgICAgICAgICB0aGlzLl9zZXR0aW5ncyA9IHsgLi4uc2V0dGluZ3MsIC4uLm5ld1NldHRpbmdzIH1cbiAgICAgICAgICAgIGlmIChyZWZyZXNoVUkpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmRpc3BsYXkoKVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuX3NldHRpbmdzXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIHVubG9hZCgpIHtcbiAgICAgICAgdGhpcy51bnN1YnNjcmliZSgpXG4gICAgfVxuXG4gICAgcHVibGljIGRpc3BsYXkoKSB7XG4gICAgICAgIGNvbnN0IHsgY29udGFpbmVyRWwgfSA9IHRoaXNcbiAgICAgICAgY29udGFpbmVyRWwuZW1wdHkoKVxuXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuICAgICAgICAgICAgLnNldE5hbWUoJ0VuYWJsZSBTdGF0dXMgQmFyIFRpbWVyJylcbiAgICAgICAgICAgIC5hZGRUb2dnbGUoKHRvZ2dsZSkgPT4ge1xuICAgICAgICAgICAgICAgIHRvZ2dsZS5zZXRWYWx1ZSh0aGlzLl9zZXR0aW5ncy51c2VTdGF0dXNCYXJUaW1lcilcbiAgICAgICAgICAgICAgICB0b2dnbGUub25DaGFuZ2UoKHZhbHVlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoeyB1c2VTdGF0dXNCYXJUaW1lcjogdmFsdWUgfSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfSlcblxuXHRcdG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuXHRcdFx0LnNldE5hbWUoJ0xvdyBBbmltYXRpb24gRlBTJylcblx0XHRcdC5zZXREZXNjKFwiSWYgeW91IGVuY291bnRlciBoaWdoIENQVSB1c2FnZSwgeW91IGNhbiBlbmFibGUgdGhpcyBvcHRpb24gdG8gbG93ZXIgdGhlIGFuaW1hdGlvbiBGUFMgdG8gc2F2ZSBDUFUgcmVzb3VyY2VzXCIpXG5cdFx0XHQuYWRkVG9nZ2xlKCh0b2dnbGUpID0+IHtcblx0XHRcdFx0dG9nZ2xlLnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmxvd0Zwcylcblx0XHRcdFx0dG9nZ2xlLm9uQ2hhbmdlKCh2YWx1ZTogYm9vbGVhbikgPT4ge1xuXHRcdFx0XHRcdHRoaXMudXBkYXRlU2V0dGluZ3MoeyBsb3dGcHM6IHZhbHVlIH0pXG5cdFx0XHRcdH0pXG5cdFx0XHR9KVxuXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKS5zZXRIZWFkaW5nKCkuc2V0TmFtZSgnTm90aWZpY2F0aW9uJylcblxuICAgICAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbClcbiAgICAgICAgICAgIC5zZXROYW1lKCdVc2UgU3lzdGVtIE5vdGlmaWNhdGlvbicpXG4gICAgICAgICAgICAuYWRkVG9nZ2xlKCh0b2dnbGUpID0+IHtcbiAgICAgICAgICAgICAgICB0b2dnbGUuc2V0VmFsdWUodGhpcy5fc2V0dGluZ3MudXNlU3lzdGVtTm90aWZpY2F0aW9uKVxuICAgICAgICAgICAgICAgIHRvZ2dsZS5vbkNoYW5nZSgodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyh7IHVzZVN5c3RlbU5vdGlmaWNhdGlvbjogdmFsdWUgfSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfSlcbiAgICAgICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpXG4gICAgICAgICAgICAuc2V0TmFtZSgnU291bmQgTm90aWZpY2F0aW9uJylcbiAgICAgICAgICAgIC5hZGRUb2dnbGUoKHRvZ2dsZSkgPT4ge1xuICAgICAgICAgICAgICAgIHRvZ2dsZS5zZXRWYWx1ZSh0aGlzLl9zZXR0aW5ncy5ub3RpZmljYXRpb25Tb3VuZClcbiAgICAgICAgICAgICAgICB0b2dnbGUub25DaGFuZ2UoKHZhbHVlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoeyBub3RpZmljYXRpb25Tb3VuZDogdmFsdWUgfSwgdHJ1ZSlcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgfSlcblxuICAgICAgICBpZiAodGhpcy5fc2V0dGluZ3Mubm90aWZpY2F0aW9uU291bmQpIHtcbiAgICAgICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuICAgICAgICAgICAgICAgIC5zZXROYW1lKCdDdXN0b20gTm90aWZpY2F0aW9uIEF1ZGlvJylcbiAgICAgICAgICAgICAgICAuYWRkVGV4dCgodGV4dCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0ZXh0LmlucHV0RWwuc3R5bGUud2lkdGggPSAnMTAwJSdcbiAgICAgICAgICAgICAgICAgICAgdGV4dC5zZXRQbGFjZWhvbGRlcigncGF0aC90by9zb3VuZC5tcDMnKVxuICAgICAgICAgICAgICAgICAgICB0ZXh0LnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmN1c3RvbVNvdW5kKVxuICAgICAgICAgICAgICAgICAgICB0ZXh0Lm9uQ2hhbmdlKCh2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyh7IGN1c3RvbVNvdW5kOiB2YWx1ZSB9KVxuICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgLmFkZEV4dHJhQnV0dG9uKChidXR0b24pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgYnV0dG9uLnNldEljb24oJ3BsYXknKVxuICAgICAgICAgICAgICAgICAgICBidXR0b24uc2V0VG9vbHRpcCgncGxheScpXG4gICAgICAgICAgICAgICAgICAgIGJ1dHRvbi5vbkNsaWNrKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLnRpbWVyPy5wbGF5QXVkaW8oKVxuICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgIH1cblxuICAgICAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbCkuc2V0SGVhZGluZygpLnNldE5hbWUoJ1Rhc2snKVxuICAgICAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbClcbiAgICAgICAgICAgIC5zZXROYW1lKCdFbmFibGUgVGFzayBUcmFja2luZycpXG4gICAgICAgICAgICAuc2V0RGVzYyhcbiAgICAgICAgICAgICAgICAnSW1wb3J0YW50OiBFbmFibGluZyB0aGlzIGZlYXR1cmUgd2lsbCBhdXRvbWF0aWNhbGx5IGFkZCBhIGJsb2NrIElEIHdoZW4gYWN0aXZhdGluZyBhIHRhc2ssIHVubGVzcyBhIGJsb2NrIElEIGlzIGFscmVhZHkgcHJlc2VudC4nLFxuICAgICAgICAgICAgKVxuICAgICAgICAgICAgLmFkZFRvZ2dsZSgodG9nZ2xlKSA9PiB7XG4gICAgICAgICAgICAgICAgdG9nZ2xlLnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmVuYWJsZVRhc2tUcmFja2luZylcbiAgICAgICAgICAgICAgICB0b2dnbGUub25DaGFuZ2UoKHZhbHVlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoeyBlbmFibGVUYXNrVHJhY2tpbmc6IHZhbHVlIH0pXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuICAgICAgICAgICAgLnNldE5hbWUoJ1Nob3cgVGFzayBQcm9ncmVzcyBCYWNrZ3JvdW5kJylcbiAgICAgICAgICAgIC5hZGRUb2dnbGUoKHRvZ2dsZSkgPT4ge1xuICAgICAgICAgICAgICAgIHRvZ2dsZS5zZXRWYWx1ZSh0aGlzLl9zZXR0aW5ncy5zaG93VGFza1Byb2dyZXNzKVxuICAgICAgICAgICAgICAgIHRvZ2dsZS5vbkNoYW5nZSgodmFsdWUpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyh7IHNob3dUYXNrUHJvZ3Jlc3M6IHZhbHVlIH0pXG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuICAgICAgICAgICAgLnNldE5hbWUoJ1Rhc2sgRm9ybWF0JylcbiAgICAgICAgICAgIC5hZGREcm9wZG93bigoZHJvcGRvd24pID0+IHtcbiAgICAgICAgICAgICAgICBkcm9wZG93bi5zZWxlY3RFbC5zdHlsZS53aWR0aCA9ICcxNjBweCdcbiAgICAgICAgICAgICAgICBkcm9wZG93bi5hZGRPcHRpb25zKHtcbiAgICAgICAgICAgICAgICAgICAgVEFTS1M6ICdUYXNrcyBFbW9qaSBGb3JtYXQnLFxuICAgICAgICAgICAgICAgICAgICBEQVRBVklFVzogJ0RhdGF2aWV3JyxcbiAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIGRyb3Bkb3duLnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLnRhc2tGb3JtYXQpXG4gICAgICAgICAgICAgICAgZHJvcGRvd24ub25DaGFuZ2UoKHZhbHVlOiBzdHJpbmcpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyhcbiAgICAgICAgICAgICAgICAgICAgICAgIHsgdGFza0Zvcm1hdDogdmFsdWUgYXMgVGFza0Zvcm1hdCB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICB9KVxuXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKS5zZXRIZWFkaW5nKCkuc2V0TmFtZSgnTG9nJylcbiAgICAgICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpLnNldE5hbWUoJ0xvZyBGaWxlJykuYWRkRHJvcGRvd24oKGRyb3Bkb3duKSA9PiB7XG4gICAgICAgICAgICBkcm9wZG93bi5zZWxlY3RFbC5zdHlsZS53aWR0aCA9ICcxNjBweCdcbiAgICAgICAgICAgIGRyb3Bkb3duLmFkZE9wdGlvbnMoeyBOT05FOiAnTm9uZScgfSlcbiAgICAgICAgICAgIGlmIChhcHBIYXNEYWlseU5vdGVzUGx1Z2luTG9hZGVkKCkpIHtcbiAgICAgICAgICAgICAgICBkcm9wZG93bi5hZGRPcHRpb25zKHsgREFJTFk6ICdEYWlseSBub3RlJyB9KVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGFwcEhhc1dlZWtseU5vdGVzUGx1Z2luTG9hZGVkKCkpIHtcbiAgICAgICAgICAgICAgICBkcm9wZG93bi5hZGRPcHRpb25zKHsgV0VFS0xZOiAnV2Vla2x5IG5vdGUnIH0pXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBkcm9wZG93bi5hZGRPcHRpb25zKHsgRklMRTogJ0ZpbGUnIH0pXG4gICAgICAgICAgICBkcm9wZG93bi5zZXRWYWx1ZSh0aGlzLl9zZXR0aW5ncy5sb2dGaWxlKVxuICAgICAgICAgICAgZHJvcGRvd24ub25DaGFuZ2UoKHZhbHVlOiBzdHJpbmcpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZVNldHRpbmdzKHsgbG9nRmlsZTogdmFsdWUgYXMgTG9nRmlsZVR5cGUgfSwgdHJ1ZSlcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pXG5cbiAgICAgICAgaWYgKHRoaXMuX3NldHRpbmdzLmxvZ0ZpbGUgIT0gJ05PTkUnKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5fc2V0dGluZ3MubG9nRmlsZSA9PT0gJ0ZJTEUnKSB7XG4gICAgICAgICAgICAgICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpXG4gICAgICAgICAgICAgICAgICAgIC5zZXROYW1lKCdMb2cgZmlsZSBwYXRoJylcbiAgICAgICAgICAgICAgICAgICAgLnNldERlc2MoJ1RoZSBmaWxlIHRvIGxvZyBwb21vZG9ybyBzZXNzaW9ucyB0bycpXG4gICAgICAgICAgICAgICAgICAgIC5hZGRUZXh0KCh0ZXh0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LmlucHV0RWwuc3R5bGUud2lkdGggPSAnMzAwcHgnXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmxvZ1BhdGgpXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0Lm9uQ2hhbmdlKCh2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoeyBsb2dQYXRoOiB2YWx1ZSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpXG4gICAgICAgICAgICAgICAgLnNldE5hbWUoJ0xvZyBMZXZlbCcpXG4gICAgICAgICAgICAgICAgLmFkZERyb3Bkb3duKChkcm9wZG93bikgPT4ge1xuICAgICAgICAgICAgICAgICAgICBkcm9wZG93bi5zZWxlY3RFbC5zdHlsZS53aWR0aCA9ICcxNjBweCdcbiAgICAgICAgICAgICAgICAgICAgZHJvcGRvd24uYWRkT3B0aW9ucyh7XG4gICAgICAgICAgICAgICAgICAgICAgICBBTEw6ICdBbGwnLFxuICAgICAgICAgICAgICAgICAgICAgICAgV09SSzogJ1dvcmsnLFxuICAgICAgICAgICAgICAgICAgICAgICAgQlJFQUs6ICdCcmVhaycsXG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgIGRyb3Bkb3duLnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmxvZ0xldmVsKVxuICAgICAgICAgICAgICAgICAgICBkcm9wZG93bi5vbkNoYW5nZSgodmFsdWU6IHN0cmluZykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyh7IGxvZ0xldmVsOiB2YWx1ZSBhcyBMb2dMZXZlbCB9KVxuICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIH0pXG5cbiAgICAgICAgICAgIGNvbnN0IGhhc1RlbXBsYXRlciA9ICEhZ2V0VGVtcGxhdGVyKHRoaXMuYXBwKVxuXG4gICAgICAgICAgICBsZXQgZXhhbXBsZSA9ICcnXG4gICAgICAgICAgICBpZiAodGhpcy5fc2V0dGluZ3MubG9nRm9ybWF0ID09ICdTSU1QTEUnKSB7XG4gICAgICAgICAgICAgICAgZXhhbXBsZSA9IGAqKldPUksoMjVtKSoqOiBmcm9tICR7bW9tZW50KClcbiAgICAgICAgICAgICAgICAgICAgLnN1YnRyYWN0KDI1LCAnbWludXRlcycpXG4gICAgICAgICAgICAgICAgICAgIC5mb3JtYXQoJ0hIOm1tJyl9IC0gJHttb21lbnQoKS5mb3JtYXQoJ0hIOm1tJyl9YFxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHRoaXMuX3NldHRpbmdzLmxvZ0Zvcm1hdCA9PSAnVkVSQk9TRScpIHtcbiAgICAgICAgICAgICAgICBleGFtcGxlID0gYC0gXHVEODNDXHVERjQ1IChwb21vZG9ybzo6V09SSykgKGR1cmF0aW9uOjogMjVtKSAoYmVnaW46OiAke21vbWVudCgpXG4gICAgICAgICAgICAgICAgICAgIC5zdWJ0cmFjdCgyNSwgJ21pbnV0ZXMnKVxuICAgICAgICAgICAgICAgICAgICAuZm9ybWF0KCdZWVlZLU1NLUREIEhIOm1tJyl9KSAtIChlbmQ6OiAke21vbWVudCgpLmZvcm1hdChcbiAgICAgICAgICAgICAgICAgICAgJ1lZWVktTU0tREQgSEg6bW0nLFxuICAgICAgICAgICAgICAgICl9KWBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKVxuICAgICAgICAgICAgICAgIC5zZXROYW1lKCdMb2cgRm9ybWF0JylcbiAgICAgICAgICAgICAgICAuc2V0RGVzYyhleGFtcGxlKVxuICAgICAgICAgICAgICAgIC5hZGREcm9wZG93bigoZHJvcGRvd24pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgZHJvcGRvd24uc2VsZWN0RWwuc3R5bGUud2lkdGggPSAnMTYwcHgnXG4gICAgICAgICAgICAgICAgICAgIGRyb3Bkb3duLmFkZE9wdGlvbnMoe1xuICAgICAgICAgICAgICAgICAgICAgICAgU0lNUExFOiAnU2ltcGxlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIFZFUkJPU0U6ICdWZXJib3NlJyxcbiAgICAgICAgICAgICAgICAgICAgICAgIENVU1RPTTogJ0N1c3RvbScsXG4gICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgIGRyb3Bkb3duLnNldFZhbHVlKHRoaXMuX3NldHRpbmdzLmxvZ0Zvcm1hdClcblxuICAgICAgICAgICAgICAgICAgICBkcm9wZG93bi5vbkNoYW5nZSgodmFsdWU6IHN0cmluZykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyhcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB7IGxvZ0Zvcm1hdDogdmFsdWUgYXMgTG9nRm9ybWF0IH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB9KVxuXG5cbiAgICAgICAgICAgIGlmICh0aGlzLl9zZXR0aW5ncy5sb2dGb3JtYXQgPT0gJ0NVU1RPTScpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBsb2dUZW1wbGF0ZSA9IG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKS5zZXROYW1lKFxuICAgICAgICAgICAgICAgICAgICAnTG9nIHRlbXBsYXRlJyxcbiAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgaWYgKGhhc1RlbXBsYXRlcikge1xuICAgICAgICAgICAgICAgICAgICBsb2dUZW1wbGF0ZS5hZGRUZXh0QXJlYSgodGV4dCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dC5pbnB1dEVsLnN0eWxlLndpZHRoID0gJzEwMCUnXG4gICAgICAgICAgICAgICAgICAgICAgICB0ZXh0LmlucHV0RWwuc3R5bGUucmVzaXplID0gJ3ZlcnRpY2FsJ1xuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dC5zZXRQbGFjZWhvbGRlcignPCUgdGVtcGxhdGVyIHNjcmlwdCBnb2VzIGhlcmUgJT4nKVxuICAgICAgICAgICAgICAgICAgICAgICAgdGV4dC5zZXRWYWx1ZSh0aGlzLl9zZXR0aW5ncy5sb2dUZW1wbGF0ZSlcbiAgICAgICAgICAgICAgICAgICAgICAgIHRleHQub25DaGFuZ2UoKHZhbHVlKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51cGRhdGVTZXR0aW5ncyh7IGxvZ1RlbXBsYXRlOiB2YWx1ZSB9KVxuICAgICAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBsb2dUZW1wbGF0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgLnNldERlc2MoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY3JlYXRlRnJhZ21lbnQoKGZyYWdtZW50KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHRleHQxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRleHQxLnNldFRleHQoJ1JlcXVpcmVzICcpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRleHQxLnN0eWxlLmNvbG9yID0gJ3ZhcigtLXRleHQtZXJyb3IpJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBhID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGEuc2V0VGV4dCgnVGVtcGxhdGVyJylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYS5ocmVmID1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICdvYnNpZGlhbjovL3Nob3ctcGx1Z2luP2lkPXRlbXBsYXRlci1vYnNpZGlhbidcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdGV4dDIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGV4dDIuc2V0VGV4dChcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICcgcGx1Z2luIHRvIGJlIGVuYWJsZWQsIHRoZW4gY2xpY2sgdGhlIHJlZnJlc2ggYnV0dG9uJyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0Mi5zdHlsZS5jb2xvciA9ICd2YXIoLS10ZXh0LWVycm9yKSdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZnJhZ21lbnQuYXBwZW5kKHRleHQxLCBhLCB0ZXh0MilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgICAgICAgICAgICAgIC5hZGRCdXR0b24oKGJ1dHRvbikgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJ1dHRvbi5zZXRJY29uKCdyZWZyZXNoLWNjdycpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYnV0dG9uLm9uQ2xpY2soKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmRpc3BsYXkoKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICB9KVxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIG5ldyBTZXR0aW5nKGNvbnRhaW5lckVsKS5hZGRCdXR0b24oKGJ1dHRvbikgPT4ge1xuICAgICAgICAgICAgYnV0dG9uLnNldEJ1dHRvblRleHQoJ1Jlc3RvcmUgU2V0dGluZ3MnKVxuICAgICAgICAgICAgYnV0dG9uLm9uQ2xpY2soKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMudXBkYXRlU2V0dGluZ3MoUG9tb2Rvcm9TZXR0aW5ncy5ERUZBVUxUX1NFVFRJTkdTLCB0cnVlKVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfSlcbiAgICB9XG59XG4iLCAiaW1wb3J0IFBvbW9kb3JvU2V0dGluZ3MgZnJvbSAnU2V0dGluZ3MnXG5pbXBvcnQgeyB3cml0YWJsZSB9IGZyb20gJ3N2ZWx0ZS9zdG9yZSdcblxuZXhwb3J0IGNvbnN0IHNldHRpbmdzID0gUG9tb2Rvcm9TZXR0aW5ncy5zZXR0aW5nc1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gICAgc2V0dGluZ3MsXG59XG4iLCAiPHNjcmlwdCBsYW5nPVwidHNcIj5cbmltcG9ydCBUYXNrSXRlbUNvbXBvbmVudCBmcm9tICdUYXNrSXRlbUNvbXBvbmVudC5zdmVsdGUnXG5pbXBvcnQgdHlwZSBUYXNrVHJhY2tlciBmcm9tICdUYXNrVHJhY2tlcidcbmltcG9ydCBUYXNrcywgeyB0eXBlIFRhc2tJdGVtIH0gZnJvbSAnVGFza3MnXG5pbXBvcnQgeyBzZXR0aW5ncyB9IGZyb20gJ3N0b3JlcydcbmltcG9ydCB7IE1lbnUgfSBmcm9tICdvYnNpZGlhbidcblxuZXhwb3J0IGxldCB0YXNrczogVGFza3NcbmV4cG9ydCBsZXQgdHJhY2tlcjogVGFza1RyYWNrZXJcbmV4cG9ydCBsZXQgcmVuZGVyOiAoY29udGVudDogc3RyaW5nLCBlbDogSFRNTEVsZW1lbnQpID0+IHZvaWRcbmNvbnN0IHIgPSAoY29udGVudDogc3RyaW5nLCBlbDogSFRNTEVsZW1lbnQpID0+IHtcbiAgICByZW5kZXIoY29udGVudCwgZWwpXG59XG5cbmxldCBzdGF0dXMgPSAnJ1xubGV0IHF1ZXJ5ID0gJydcblxuJDogZmlsdGVyZWQgPSAkdGFza3NcbiAgICA/ICR0YXNrcy5saXN0LmZpbHRlcigoaXRlbSkgPT4ge1xuICAgICAgICAgIGxldCBzdGF0dXNNYXRjaCA9IHRydWVcbiAgICAgICAgICBsZXQgdGV4dE1hdGNoID0gdHJ1ZVxuICAgICAgICAgIGlmIChxdWVyeSkge1xuICAgICAgICAgICAgICB0ZXh0TWF0Y2ggPSBpdGVtLm5hbWUudG9Mb3dlckNhc2UoKS5pbmNsdWRlcyhxdWVyeS50b0xvd2VyQ2FzZSgpKVxuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoc3RhdHVzKSB7XG4gICAgICAgICAgICAgIGlmIChzdGF0dXMgPT09ICd0b2RvJykgc3RhdHVzTWF0Y2ggPSAhaXRlbS5jaGVja2VkXG4gICAgICAgICAgICAgIGlmIChzdGF0dXMgPT09ICdjb21wbGV0ZWQnKSBzdGF0dXNNYXRjaCA9IGl0ZW0uY2hlY2tlZFxuICAgICAgICAgIH1cblxuICAgICAgICAgIHJldHVybiBzdGF0dXNNYXRjaCAmJiB0ZXh0TWF0Y2hcbiAgICAgIH0pXG4gICAgOiBbXVxuXG5jb25zdCBhY3RpdmVUYXNrID0gKHRhc2s6IFRhc2tJdGVtKSA9PiB7XG4gICAgdHJhY2tlci5hY3RpdmUodGFzaylcbn1cblxuY29uc3QgdG9nZ2xlUGlubmVkID0gKCkgPT4ge1xuICAgIHRyYWNrZXIudG9nZ2xlUGlubmVkKClcbn1cblxuY29uc3QgY2hhbmdlVGFza05hbWUgPSAoZTogRXZlbnQpID0+IHtcbiAgICBsZXQgdGFyZ2V0ID0gZS50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudFxuICAgIHRyYWNrZXIuc2V0VGFza05hbWUodGFyZ2V0LnZhbHVlKVxufVxuXG5jb25zdCByZW1vdmVUYXNrID0gKCkgPT4ge1xuICAgIHRyYWNrZXIuY2xlYXIoKVxufVxuXG5jb25zdCBwcm9ncmVzcyA9IChpdGVtOiBUYXNrSXRlbSkgPT4ge1xuICAgIGlmICghJHNldHRpbmdzLnNob3dUYXNrUHJvZ3Jlc3MpIHtcbiAgICAgICAgcmV0dXJuIDBcbiAgICB9XG4gICAgaWYgKGl0ZW0uZXhwZWN0ZWQgPiAwICYmIGl0ZW0uYWN0dWFsID49IDApIHtcbiAgICAgICAgcmV0dXJuICgoaXRlbS5hY3R1YWwgLyBpdGVtLmV4cGVjdGVkKSAqIDEwMCkudG9GaXhlZCgyKVxuICAgIH1cbiAgICByZXR1cm4gMFxufVxuXG5jb25zdCBwcm9ncmVzc1RleHQgPSAoaXRlbTogVGFza0l0ZW0pID0+IHtcbiAgICBsZXQgeyBhY3R1YWwsIGV4cGVjdGVkIH0gPSBpdGVtXG4gICAgaWYgKGV4cGVjdGVkID4gMCkge1xuICAgICAgICBsZXQgdW5maW5pc2hlZCA9IGV4cGVjdGVkIC0gYWN0dWFsXG4gICAgICAgIGxldCBtYXggPSBNYXRoLm1heChleHBlY3RlZCwgYWN0dWFsKVxuICAgICAgICBpZiAobWF4ID4gMTApIHtcbiAgICAgICAgICAgIGlmICh1bmZpbmlzaGVkID4gMCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBg4peMIHggJHt1bmZpbmlzaGVkfSDwn42FIHggJHthY3R1YWx9YFxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gYPCfjYUgeCAke2V4cGVjdGVkfSAg8J+lqyB4ICR7TWF0aC5hYnModW5maW5pc2hlZCl9YFxuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgaWYgKHVuZmluaXNoZWQgPiAwKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGAkeyfwn42FJy5yZXBlYXQoYWN0dWFsKX0keyfil4wnLnJlcGVhdCh1bmZpbmlzaGVkKX1gXG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiBgJHsn8J+NhScucmVwZWF0KGV4cGVjdGVkKX0keyfwn6WrJy5yZXBlYXQoXG4gICAgICAgICAgICAgICAgICAgIE1hdGguYWJzKHVuZmluaXNoZWQpLFxuICAgICAgICAgICAgICAgICl9YFxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgICAgcmV0dXJuIGFjdHVhbCA+IDEwXG4gICAgICAgICAgICA/IGDwn42FIHggJHthY3R1YWx9YFxuICAgICAgICAgICAgOiBhY3R1YWwgPiAwXG4gICAgICAgICAgICAgID8gYCR7J/CfjYUnLnJlcGVhdChhY3R1YWwpfWBcbiAgICAgICAgICAgICAgOiBgLSAtYFxuICAgIH1cbn1cblxuY29uc3Qgb3BlbkZpbGUgPSAoZTogTW91c2VFdmVudCkgPT4ge1xuICAgIHRyYWNrZXIub3BlbkZpbGUoZSlcbn1cblxuY29uc3Qgc2hvd1Rhc2tNZW51ID0gKHRhc2s6IFRhc2tJdGVtKSA9PiAoZTogTW91c2VFdmVudCkgPT4ge1xuICAgIGNvbnN0IG1lbnUgPSBuZXcgTWVudSgpXG4gICAgbWVudS5hZGRJdGVtKChpdGVtKSA9PiB7XG4gICAgICAgIGl0ZW0uc2V0VGl0bGUoJ09wZW4nKS5vbkNsaWNrKCgpID0+IHtcbiAgICAgICAgICAgIHRyYWNrZXIub3BlblRhc2soZSwgdGFzaylcbiAgICAgICAgfSlcbiAgICB9KVxuICAgIG1lbnUuc2hvd0F0TW91c2VFdmVudChlKVxufVxuPC9zY3JpcHQ+XG5cbjwhLS0gc3ZlbHRlLWlnbm9yZSBhMTF5LWNsaWNrLWV2ZW50cy1oYXZlLWtleS1ldmVudHMgLS0+XG48IS0tIHN2ZWx0ZS1pZ25vcmUgYTExeS1uby1zdGF0aWMtZWxlbWVudC1pbnRlcmFjdGlvbnMgLS0+XG5cbnsjaWYgJHRyYWNrZXIuZmlsZX1cbiAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tdGFza3Mtd3JhcHBlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tdGFza3MtaGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tdGFza3MtaGVhZGVyLXRpdGxlXCI+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwb21vZG9yby10YXNrcy1waW5cIiBvbjpjbGljaz17dG9nZ2xlUGlubmVkfT5cbiAgICAgICAgICAgICAgICAgICAgeyNpZiAhJHRyYWNrZXIucGlubmVkfVxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjEyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2Utd2lkdGg9XCIyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJsdWNpZGUgbHVjaWRlLXBpblwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPjxsaW5lIHgxPVwiMTJcIiB4Mj1cIjEyXCIgeTE9XCIxN1wiIHkyPVwiMjJcIiAvPjxwYXRoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGQ9XCJNNSAxN2gxNHYtMS43NmEyIDIgMCAwIDAtMS4xMS0xLjc5bC0xLjc4LS45QTIgMiAwIDAgMSAxNSAxMC43NlY2aDFhMiAyIDAgMCAwIDAtNEg4YTIgMiAwIDAgMCAwIDRoMXY0Ljc2YTIgMiAwIDAgMS0xLjExIDEuNzlsLTEuNzguOUEyIDIgMCAwIDAgNSAxNS4yNFpcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+PC9zdmdcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgezplbHNlfVxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjEyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2Utd2lkdGg9XCIyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJsdWNpZGUgbHVjaWRlLXBpbi1vZmZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID48bGluZSB4MT1cIjJcIiB4Mj1cIjIyXCIgeTE9XCIyXCIgeTI9XCIyMlwiIC8+PGxpbmVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgeDE9XCIxMlwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHgyPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB5MT1cIjE3XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgeTI9XCIyMlwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz48cGF0aFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkPVwiTTkgOXYxLjc2YTIgMiAwIDAgMS0xLjExIDEuNzlsLTEuNzguOUEyIDIgMCAwIDAgNSAxNS4yNFYxN2gxMlwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLz48cGF0aCBkPVwiTTE1IDkuMzRWNmgxYTIgMiAwIDAgMCAwLTRINy44OVwiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgey9pZn1cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJwb21vZG9yby10YXNrcy1maWxlLW5hbWVcIiBvbjpjbGljaz17b3BlbkZpbGV9PlxuICAgICAgICAgICAgICAgICAgICB7JHRyYWNrZXIuZmlsZS5uYW1lfVxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLWNvdW50XCI+XG4gICAgICAgICAgICAgICAgICAgIHtmaWx0ZXJlZC5sZW5ndGh9IHRhc2tzXG4gICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICB7I2lmICR0YXNrcy5saXN0Lmxlbmd0aCA+IDB9XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLWFjdGl2ZVwiPlxuICAgICAgICAgICAgICAgICAgICB7I2lmICR0cmFja2VyLnRhc2t9XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tdGFza3MtaXRlbVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby10YXNrcy1uYW1lXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWU9eyR0cmFja2VyLnRhc2s/Lm5hbWV9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbjppbnB1dD17Y2hhbmdlVGFza05hbWV9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLXJlbW92ZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbjpjbGljaz17cmVtb3ZlVGFza31cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjEyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2Utd2lkdGg9XCIyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJsdWNpZGUgbHVjaWRlLXhcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID48cGF0aCBkPVwiTTE4IDYgNiAxOFwiIC8+PHBhdGhcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZD1cIm02IDYgMTIgMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+PC9zdmdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIHsvaWZ9XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLXRvb2xiYXJcIj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLWZpbHRlcnNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb246Y2xpY2s9eygpID0+IChzdGF0dXMgPSAnJyl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJwb21vZG9yby10YXNrcy1maWx0ZXIge3N0YXR1cyA9PT0gJydcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyAnZmlsdGVyLWFjdGl2ZSdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiAnJ31cIj5BbGw8L3NwYW5cbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb246Y2xpY2s9eygpID0+IChzdGF0dXMgPSAndG9kbycpfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicG9tb2Rvcm8tdGFza3MtZmlsdGVyIHtzdGF0dXMgPT09ICd0b2RvJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/ICdmaWx0ZXItYWN0aXZlJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6ICcnfVwiPlRvZG88L3NwYW5cbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb246Y2xpY2s9eygpID0+IChzdGF0dXMgPSAnY29tcGxldGVkJyl9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJwb21vZG9yby10YXNrcy1maWx0ZXIge3N0YXR1cyA9PT0gJ2NvbXBsZXRlZCdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyAnZmlsdGVyLWFjdGl2ZSdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiAnJ31cIj5Db21wbGV0ZWQ8L3NwYW5cbiAgICAgICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLXRleHQtZmlsdGVyXCI+XG4gICAgICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZT1cInRleHRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgYmluZDp2YWx1ZT17cXVlcnl9XG4gICAgICAgICAgICAgICAgICAgICAgICBwbGFjZWhvbGRlcj1cIlNlYXJjaC4uLlwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICB7L2lmfVxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgeyNpZiBmaWx0ZXJlZC5sZW5ndGggPiAwfVxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLWxpc3RcIj5cbiAgICAgICAgICAgICAgICB7I2VhY2ggZmlsdGVyZWQgYXMgaXRlbX1cbiAgICAgICAgICAgICAgICAgICAgPGRpdlxuICAgICAgICAgICAgICAgICAgICAgICAgb246Y2xpY2s9eygpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhY3RpdmVUYXNrKGl0ZW0pXG4gICAgICAgICAgICAgICAgICAgICAgICB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgb246Y29udGV4dG1lbnU9e3Nob3dUYXNrTWVudShpdGVtKX1cbiAgICAgICAgICAgICAgICAgICAgICAgIHN0eWxlPVwiYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCByZ2JhKHZhcigtLWNvbG9yLWdyZWVuLXJnYiksMC4yNSkge3Byb2dyZXNzKFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGl0ZW0sXG4gICAgICAgICAgICAgICAgICAgICAgICApfSUsIHRyYW5zcGFyZW50IDAlKVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInBvbW9kb3JvLXRhc2tzLWl0ZW0ge2l0ZW0uY2hlY2tlZFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gJ3BvbW9kb3JvLXRhc2tzLWNoZWNrZWQnXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgOiAnJ31cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tdGFza3MtbmFtZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHsjaWYgaXRlbS5jaGVja2VkfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3ZnXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0PVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiMlwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibHVjaWRlIGx1Y2lkZS1jaGVja1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+PHBhdGggZD1cIk0yMCA2IDkgMTdsLTUtNVwiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHs6ZWxzZX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aD1cIjEyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjEyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImx1Y2lkZSBsdWNpZGUtY2lyY2xlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID48Y2lyY2xlIGN4PVwiMTJcIiBjeT1cIjEyXCIgcj1cIjEwXCIgLz48L3N2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgey9pZn1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8VGFza0l0ZW1Db21wb25lbnRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVuZGVyPXtyfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb250ZW50PXtpdGVtLmRlc2NyaXB0aW9ufVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby10YXNrcy1wcm9ncmVzc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtwcm9ncmVzc1RleHQoaXRlbSl9XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgey9lYWNofVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIHsvaWZ9XG4gICAgPC9kaXY+XG57L2lmfVxuXG48c3R5bGU+XG4ucG9tb2Rvcm8tdGFza3Mtd3JhcHBlciB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmFja2dyb3VuZC1tb2RpZmllci1ib3JkZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLWhlYWRlci10aXRsZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tYmFja2dyb3VuZC1tb2RpZmllci1hY3RpdmUtaG92ZXIpO1xuICAgIHBhZGRpbmc6IDAuNXJlbSAxcmVtO1xuICAgIGZvbnQtc2l6ZTogMXJlbTtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICBhbGlnbi1pdGVtczogZmxleC1lbmQ7XG59XG5cbi5wb21vZG9yby10YXNrcy1oZWFkZXItdGl0bGUgLnBvbW9kb3JvLXRhc2tzLWZpbGUtbmFtZSB7XG4gICAgZmxleDogMTtcbiAgICB0ZXh0LXdyYXA6IG5vd3JhcDtcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xuICAgIHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzO1xuICAgIHBhZGRpbmctcmlnaHQ6IDVweDtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLWZpbGUtbmFtZSB7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtaGVhZGVyLXRpdGxlIC5wb21vZG9yby10YXNrcy1jb3VudCB7XG4gICAgd2lkdGg6IDUwcHg7XG59XG5cbi5wb21vZG9yby10YXNrcy1saXN0LFxuLnBvbW9kb3JvLXRhc2tzLWFjdGl2ZSB7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLWJhY2tncm91bmQtbW9kaWZpZXItYm9yZGVyKTtcbiAgICB3aWR0aDogMTAwJTtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLWl0ZW0ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBwYWRkaW5nOiAwLjVyZW0gMXJlbTtcbiAgICBkaXNwbGF5OiBmbGV4O1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtbGlzdCAucG9tb2Rvcm8tdGFza3MtaXRlbSB7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtdG9vbGJhciB7XG4gICAgd2lkdGg6IDEwMCU7XG59XG5cbi5wb21vZG9yby10YXNrcy1jb3VudCB7XG4gICAgY29sb3I6IHZhcigtLXRleHQtZmFpbnQpO1xuICAgIGZvbnQtc2l6ZTogMC44cmVtO1xuICAgIHRleHQtd3JhcDogbm93cmFwO1xufVxuLnBvbW9kb3JvLXRhc2tzLWZpbHRlcnMge1xuICAgIHBhZGRpbmc6IDAuNXJlbSAxcmVtO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtdGV4dC1maWx0ZXIge1xuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCB2YXIoLS1iYWNrZ3JvdW5kLW1vZGlmaWVyLWJvcmRlcik7XG4gICAgcGFkZGluZzogMC41cmVtIDByZW07XG59XG5cbi5wb21vZG9yby10YXNrcy13cmFwcGVyIGlucHV0IHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBmb250LXNpemU6IDAuOHJlbTtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgYm9yZGVyLXJhZGl1czogMDtcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLXdyYXBwZXIgaW5wdXQ6YWN0aXZlIHtcbiAgICBib3JkZXI6IG5vbmU7XG4gICAgYm94LXNoYWRvdzogbm9uZTtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLXdyYXBwZXIgaW5wdXQ6Zm9jdXMge1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBib3gtc2hhZG93OiBub25lO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtdGV4dC1maWx0ZXIgaW5wdXQge1xuICAgIGhlaWdodDogMC44cmVtO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtZmlsdGVyIHtcbiAgICBmb250LXNpemU6IDAuOHJlbTtcbiAgICBwYWRkaW5nOiAxcHggN3B4O1xuICAgIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gICAgY3Vyc29yOiBwb2ludGVyO1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLW5hbWUgc3ZnIHtcbiAgICBtYXJnaW4tcmlnaHQ6IDVweDtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLW5hbWUgc3ZnIHtcbiAgICBjb2xvcjogdmFyKC0tY29sb3ItYmx1ZSk7XG59XG5cbi5wb21vZG9yby10YXNrcy1jaGVja2VkIC5wb21vZG9yby10YXNrcy1uYW1lIHN2ZyB7XG4gICAgY29sb3I6IHZhcigtLWNvbG9yLWdyZWVuKTtcbn1cblxuLnBvbW9kb3JvLXRhc2tzLW5hbWUge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgYWxpZ24taXRlbXM6IGJhc2VsaW5lO1xufVxuXG4uZmlsdGVyLWFjdGl2ZSB7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0taW50ZXJhY3RpdmUtYWNjZW50KTtcbiAgICBjb2xvcjogdmFyKC0tdGV4dC1vbi1hY2NlbnQtaW52ZXJ0ZWQpO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtaXRlbSArIC5wb21vZG9yby10YXNrcy1pdGVtIHtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmFja2dyb3VuZC1tb2RpZmllci1ib3JkZXIpO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtY2hlY2tlZCAucG9tb2Rvcm8tdGFza3MtbmFtZSB7XG4gICAgdGV4dC1kZWNvcmF0aW9uOiBsaW5lLXRocm91Z2g7XG4gICAgY29sb3I6IHZhcigtLXRleHQtbXV0ZWQpO1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtcGluIHtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG4gICAgcGFkZGluZy1yaWdodDogM3B4O1xufVxuXG4ucG9tb2Rvcm8tdGFza3MtcmVtb3ZlIHtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG4ucG9tb2Rvcm8tdGFza3MtcHJvZ3Jlc3Mge1xuICAgIGZvbnQtc2l6ZTogMC43cmVtO1xuICAgIGNvbG9yOiB2YXIoLS10ZXh0LW11dGVkKTtcbiAgICB0ZXh0LWFsaWduOiBlbmQ7XG4gICAgdGV4dC13cmFwOiBub3dyYXA7XG4gICAgb3ZlcmZsb3c6IGhpZGRlbjtcbn1cbjwvc3R5bGU+XG4iLCAiPHNjcmlwdCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IHNldHRpbmdzIH0gZnJvbSAnc3RvcmVzJ1xuXG5jb25zdCB1cGRhdGVXb3JrTGVuID0gKGU6IEV2ZW50KSA9PiB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZS50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudFxuICAgIGNvbnN0IHZhbHVlID0gcGFyc2VJbnQodGFyZ2V0LnZhbHVlKVxuICAgIHNldHRpbmdzLnVwZGF0ZSgocykgPT4ge1xuICAgICAgICBpZiAodmFsdWUgPj0gMSkge1xuICAgICAgICAgICAgcy53b3JrTGVuID0gdmFsdWVcbiAgICAgICAgfVxuICAgICAgICB0YXJnZXQudmFsdWUgPSBzLndvcmtMZW4udG9TdHJpbmcoKVxuICAgICAgICByZXR1cm4gc1xuICAgIH0pXG59XG5cbmNvbnN0IHVwZGF0ZUJyZWFrTGVuID0gKGU6IEV2ZW50KSA9PiB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZS50YXJnZXQgYXMgSFRNTElucHV0RWxlbWVudFxuICAgIGNvbnN0IHZhbHVlID0gcGFyc2VJbnQodGFyZ2V0LnZhbHVlKVxuICAgIHNldHRpbmdzLnVwZGF0ZSgocykgPT4ge1xuICAgICAgICBpZiAodmFsdWUgPj0gMCkge1xuICAgICAgICAgICAgcy5icmVha0xlbiA9IHZhbHVlXG4gICAgICAgIH1cbiAgICAgICAgdGFyZ2V0LnZhbHVlID0gcy53b3JrTGVuLnRvU3RyaW5nKClcbiAgICAgICAgcmV0dXJuIHNcbiAgICB9KVxufVxuPC9zY3JpcHQ+XG5cbjxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy13cmFwcGVyXCI+XG4gICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWxpc3RcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1sYWJlbFwiPldvcms8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1jb250cm9sXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0XG4gICAgICAgICAgICAgICAgICAgIHZhbHVlPXskc2V0dGluZ3Mud29ya0xlbn1cbiAgICAgICAgICAgICAgICAgICAgb246Y2hhbmdlPXt1cGRhdGVXb3JrTGVufVxuICAgICAgICAgICAgICAgICAgICBtaW49XCIxXCJcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1sYWJlbFwiPkJyZWFrPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tc2V0dGluZ3MtY29udHJvbFwiPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZT17JHNldHRpbmdzLmJyZWFrTGVufVxuICAgICAgICAgICAgICAgICAgICBvbjpjaGFuZ2U9e3VwZGF0ZUJyZWFrTGVufVxuICAgICAgICAgICAgICAgICAgICBtaW49XCIwXCJcbiAgICAgICAgICAgICAgICAgICAgdHlwZT1cIm51bWJlclwiXG4gICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1sYWJlbFwiPkF1dG8tc3RhcnQ8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1jb250cm9sXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGJpbmQ6Y2hlY2tlZD17JHNldHRpbmdzLmF1dG9zdGFydH0gLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWl0ZW1cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1sYWJlbFwiPkNvbnRpbnVlIEFmdGVyIFplcm88L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb21vZG9yby1zZXR0aW5ncy1jb250cm9sXCI+XG4gICAgICAgICAgICAgICAgPGlucHV0IHR5cGU9XCJjaGVja2JveFwiIGJpbmQ6Y2hlY2tlZD17JHNldHRpbmdzLmNvbnRpbnVlQWZ0ZXJaZXJvfSAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tc2V0dGluZ3MtaXRlbVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWxhYmVsXCI+Tm90aWZpY2F0aW9uIFNvdW5kPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tc2V0dGluZ3MtY29udHJvbFwiPlxuICAgICAgICAgICAgICAgIDxpbnB1dFxuICAgICAgICAgICAgICAgICAgICB0eXBlPVwiY2hlY2tib3hcIlxuICAgICAgICAgICAgICAgICAgICBiaW5kOmNoZWNrZWQ9eyRzZXR0aW5ncy5ub3RpZmljYXRpb25Tb3VuZH1cbiAgICAgICAgICAgICAgICAvPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9tb2Rvcm8tc2V0dGluZ3MtaXRlbVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWxhYmVsXCI+XG4gICAgICAgICAgICAgICAgUHJlZmVyIFNhdmluZyB0byBUYXNrIEZpbGVcbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLXNldHRpbmdzLWNvbnRyb2xcIj5cbiAgICAgICAgICAgICAgICA8aW5wdXQgdHlwZT1cImNoZWNrYm94XCIgYmluZDpjaGVja2VkPXskc2V0dGluZ3MubG9nRm9jdXNlZH0gLz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICA8L2Rpdj5cbjwvZGl2PlxuXG48c3R5bGU+XG4ucG9tb2Rvcm8tc2V0dGluZ3Mtd3JhcHBlcixcbi5wb21vZG9yby1zZXR0aW5ncy1saXN0LFxuLnBvbW9kb3JvLXNldHRpbmdzLWl0ZW0ge1xuICAgIHdpZHRoOiAxMDAlO1xufVxuXG4ucG9tb2Rvcm8tc2V0dGluZ3Mtd3JhcHBlciB7XG4gICAgYm9yZGVyOiAxcHggc29saWQgdmFyKC0tYmFja2dyb3VuZC1tb2RpZmllci1ib3JkZXIpO1xuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuLnBvbW9kb3JvLXNldHRpbmdzLWl0ZW0ge1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZm9udC1zaXplOiAwLjhyZW07XG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gICAgaGVpZ2h0OiAycmVtO1xuICAgIHBhZGRpbmc6IDAuNXJlbSAxcmVtO1xufVxuXG4ucG9tb2Rvcm8tc2V0dGluZ3MtaXRlbSArIC5wb21vZG9yby1zZXR0aW5ncy1pdGVtIHtcbiAgICBib3JkZXItdG9wOiAxcHggc29saWQgdmFyKC0tYmFja2dyb3VuZC1tb2RpZmllci1ib3JkZXIpO1xufVxuXG4ucG9tb2Rvcm8tc2V0dGluZ3MtaXRlbSBpbnB1dFt0eXBlPSdudW1iZXInXSB7XG4gICAgLyogd2lkdGg6IDEwMCU7ICovXG4gICAgZm9udC1zaXplOiAwLjhyZW07XG4gICAgYm9yZGVyOiBub25lO1xuICAgIGJvcmRlci1yYWRpdXM6IDA7XG4gICAgaGVpZ2h0OiAwLjhyZW07XG4gICAgdGV4dC1hbGlnbjogZW5kO1xuICAgIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50O1xufVxuXG4ucG9tb2Rvcm8tc2V0dGluZ3MtaXRlbSBpbnB1dFt0eXBlPSdudW1iZXInXTphY3RpdmUge1xuICAgIGJvcmRlcjogbm9uZTtcbiAgICBib3gtc2hhZG93OiBub25lO1xufVxuXG4ucG9tb2Rvcm8tc2V0dGluZ3MtaXRlbSBpbnB1dFt0eXBlPSdudW1iZXInXTpmb2N1cyB7XG4gICAgYm9yZGVyOiBub25lO1xuICAgIGJveC1zaGFkb3c6IG5vbmU7XG59XG48L3N0eWxlPlxuIiwgIjxzY3JpcHQgbGFuZz1cInRzXCI+XG5pbXBvcnQgVGFza3NDb21wb25lbnQgZnJvbSAnVGFza3NDb21wb25lbnQuc3ZlbHRlJ1xuaW1wb3J0IFRpbWVyU2V0dGluZ3NDb21wb25lbnQgZnJvbSAnVGltZXJTZXR0aW5nc0NvbXBvbmVudC5zdmVsdGUnXG5pbXBvcnQgdHlwZSBUaW1lciBmcm9tICdUaW1lcidcbmltcG9ydCB0eXBlIFRhc2tzIGZyb20gJ1Rhc2tzJ1xuaW1wb3J0IHR5cGUgVGFza1RyYWNrZXIgZnJvbSAnVGFza1RyYWNrZXInXG5cbmV4cG9ydCBsZXQgdGltZXI6IFRpbWVyXG5leHBvcnQgbGV0IHRhc2tzOiBUYXNrc1xuZXhwb3J0IGxldCB0cmFja2VyOiBUYXNrVHJhY2tlclxuZXhwb3J0IGxldCByZW5kZXI6IChjb250ZW50OiBzdHJpbmcsIGVsOiBIVE1MRWxlbWVudCkgPT4gdm9pZFxuXG5sZXQgZXh0cmE6ICdzZXR0aW5ncycgfCAndGFza3MnIHwgJ2Nsb3NlJyA9ICd0YXNrcydcbmNvbnN0IG9mZnNldCA9IDQ0MFxuXG4kOiBzdHJva2VPZmZzZXQgPSAkdGltZXIucmVtYWluZWQubWlsbGlzIC8gJHRpbWVyLmNvdW50ICogb2Zmc2V0XG5cblxuY29uc3Qgc3RhcnQgPSAoKSA9PiB7XG4gICAgaWYgKCEkdGltZXIucnVubmluZykge1xuICAgICAgICB0aW1lci5zdGFydCgpXG4gICAgfVxufVxuXG5jb25zdCByZXNldCA9ICgpID0+IHtcbiAgICB0aW1lci5yZXNldCgpXG59XG5cbmNvbnN0IHBhdXNlID0gKCkgPT4ge1xuICAgIGlmICgkdGltZXIucnVubmluZykge1xuICAgICAgICB0aW1lci5wYXVzZSgpXG4gICAgfVxufVxuXG5jb25zdCBza2lwID0gKCkgPT4ge1xuICAgIHRpbWVyLnJlc2V0KClcbiAgICB0aW1lci50b2dnbGVNb2RlKClcbn1cblxuY29uc3QgdG9nZ2xlVGltZXIgPSAoKSA9PiB7XG4gICAgdGltZXIudG9nZ2xlVGltZXIoKVxufVxuXG5jb25zdCB0b2dnbGVNb2RlID0gKCkgPT4ge1xuICAgIHRpbWVyLnRvZ2dsZU1vZGUoKVxufVxuXG5jb25zdCB0b2dnbGVFeHRyYSA9ICh2YWx1ZTogJ3NldHRpbmdzJyB8ICd0YXNrcycpID0+IHtcbiAgICBpZiAoZXh0cmEgPT09IHZhbHVlKSB7XG4gICAgICAgIGV4dHJhID0gJ2Nsb3NlJ1xuICAgICAgICByZXR1cm5cbiAgICB9XG4gICAgZXh0cmEgPSB2YWx1ZVxufVxuPC9zY3JpcHQ+XG5cbjwhLS0gc3ZlbHRlLWlnbm9yZSBhMTF5LWNsaWNrLWV2ZW50cy1oYXZlLWtleS1ldmVudHMgLS0+XG48IS0tIHN2ZWx0ZS1pZ25vcmUgYTExeS1uby1zdGF0aWMtZWxlbWVudC1pbnRlcmFjdGlvbnMgLS0+XG48ZGl2IGNsYXNzPVwiY29udGFpbmVyXCI+XG4gICAgPGRpdiBjbGFzcz1cIm1haW5cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpbWVyXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidGltZXItZGlzcGxheVwiPlxuICAgICAgICAgICAgICAgIDxkaXZcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJzdGF0dXMgY29udHJvbFwiXG4gICAgICAgICAgICAgICAgICAgIG9uOmNsaWNrPXt0b2dnbGVNb2RlfVxuICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgeyNpZiAkdGltZXIucnVubmluZ308c3BhbiBjbGFzcz1cImJyZWF0aFwiPjwvc3Bhbj57L2lmfVxuICAgICAgICAgICAgICAgICAgICB7I2lmICR0aW1lci5tb2RlID09PSAnV09SSyd9XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGVcIj5Xb3JrPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICB7OmVsc2V9XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1vZGVcIj5CcmVhazwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgey9pZn1cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4+PC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgb246Y2xpY2s9e3RvZ2dsZVRpbWVyfSBjbGFzcz1cImNvbnRyb2xcIj5cbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0aW1lci10ZXh0XCI+XG4gICAgICAgICAgICAgICAgICAgICAgICB7JHRpbWVyLnJlbWFpbmVkLmh1bWFufVxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzdmdcbiAgICAgICAgICAgICAgICBjbGFzcz1cInRpbWVyXCJcbiAgICAgICAgICAgICAgICB3aWR0aD1cIjE2MFwiXG4gICAgICAgICAgICAgICAgaGVpZ2h0PVwiMTYwXCJcbiAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8Zz5cbiAgICAgICAgICAgICAgICAgICAgPGNpcmNsZVxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjaXJjbGVfdGltZXJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgcj1cIjY5Ljg1Njk5XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGN5PVwiODFcIlxuICAgICAgICAgICAgICAgICAgICAgICAgY3g9XCI4MVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHJva2Utd2lkdGg9XCIyXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAgICAgICAgICAgLz5cbiAgICAgICAgICAgICAgICAgICAgPGNpcmNsZVxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJjaXJjbGVfYW5pbWF0aW9uXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHI9XCI2OS44NTY5OVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjeT1cIjgxXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGN4PVwiODFcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiOFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHlsZT1cInN0cm9rZS1kYXNob2Zmc2V0OiB7c3Ryb2tlT2Zmc2V0fVwiXG4gICAgICAgICAgICAgICAgICAgIC8+XG4gICAgICAgICAgICAgICAgPC9nPlxuICAgICAgICAgICAgPC9zdmc+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLWdyb3VwXCI+XG4gICAgICAgICAgICA8c3BhblxuICAgICAgICAgICAgICAgIG9uOmNsaWNrPXsoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRvZ2dsZUV4dHJhKCd0YXNrcycpXG4gICAgICAgICAgICAgICAgfX1cbiAgICAgICAgICAgICAgICBjbGFzcz1cImNvbnRyb2xcIlxuICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDxzdmdcbiAgICAgICAgICAgICAgICAgICAgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiXG4gICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTZcIlxuICAgICAgICAgICAgICAgICAgICBoZWlnaHQ9XCIxNlwiXG4gICAgICAgICAgICAgICAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjJcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImx1Y2lkZSBsdWNpZGUtbGlzdC10b2RvXCJcbiAgICAgICAgICAgICAgICAgICAgPjxyZWN0IHg9XCIzXCIgeT1cIjVcIiB3aWR0aD1cIjZcIiBoZWlnaHQ9XCI2XCIgcng9XCIxXCIgLz48cGF0aFxuICAgICAgICAgICAgICAgICAgICAgICAgZD1cIm0zIDE3IDIgMiA0LTRcIlxuICAgICAgICAgICAgICAgICAgICAvPjxwYXRoIGQ9XCJNMTMgNmg4XCIgLz48cGF0aCBkPVwiTTEzIDEyaDhcIiAvPjxwYXRoXG4gICAgICAgICAgICAgICAgICAgICAgICBkPVwiTTEzIDE4aDhcIlxuICAgICAgICAgICAgICAgICAgICAvPjwvc3ZnXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgPC9zcGFuPlxuXG4gICAgICAgICAgICB7I2lmICEkdGltZXIucnVubmluZ31cbiAgICAgICAgICAgICAgICA8c3BhbiBvbjpjbGljaz17c3RhcnR9IGNsYXNzPVwiY29udHJvbFwiPlxuICAgICAgICAgICAgICAgICAgICA8c3ZnXG4gICAgICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgaGVpZ2h0PVwiMTZcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiMlwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibHVjaWRlIGx1Y2lkZS1wbGF5XCJcbiAgICAgICAgICAgICAgICAgICAgICAgID48cG9seWdvbiBwb2ludHM9XCI1IDMgMTkgMTIgNSAyMSA1IDNcIiAvPjwvc3ZnXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICB7OmVsc2V9XG4gICAgICAgICAgICAgICAgPHNwYW4gb246Y2xpY2s9e3BhdXNlfSBjbGFzcz1cImNvbnRyb2xcIj5cbiAgICAgICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICAgICAgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiXG4gICAgICAgICAgICAgICAgICAgICAgICB3aWR0aD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImx1Y2lkZSBsdWNpZGUtcGF1c2VcIlxuICAgICAgICAgICAgICAgICAgICAgICAgPjxyZWN0IHdpZHRoPVwiNFwiIGhlaWdodD1cIjE2XCIgeD1cIjZcIiB5PVwiNFwiIC8+PHJlY3RcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aD1cIjRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB4PVwiMTRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHk9XCI0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIC8+PC9zdmdcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgIDwvc3Bhbj5cbiAgICAgICAgICAgIHsvaWZ9XG4gICAgICAgICAgICA8c3BhbiBvbjpjbGljaz17cmVzZXR9IGNsYXNzPVwiY29udHJvbFwiPlxuICAgICAgICAgICAgICAgIDxzdmdcbiAgICAgICAgICAgICAgICAgICAgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiXG4gICAgICAgICAgICAgICAgICAgIHdpZHRoPVwiMTZcIlxuICAgICAgICAgICAgICAgICAgICBoZWlnaHQ9XCIxNlwiXG4gICAgICAgICAgICAgICAgICAgIHZpZXdCb3g9XCIwIDAgMjQgMjRcIlxuICAgICAgICAgICAgICAgICAgICBmaWxsPVwibm9uZVwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS13aWR0aD1cIjJcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWNhcD1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIlxuICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImx1Y2lkZSBsdWNpZGUtcm90YXRlLWNjd1wiXG4gICAgICAgICAgICAgICAgICAgID48cGF0aFxuICAgICAgICAgICAgICAgICAgICAgICAgZD1cIk0zIDEyYTkgOSAwIDEgMCA5LTkgOS43NSA5Ljc1IDAgMCAwLTYuNzQgMi43NEwzIDhcIlxuICAgICAgICAgICAgICAgICAgICAvPjxwYXRoIGQ9XCJNMyAzdjVoNVwiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBvbjpjbGljaz17c2tpcH0gY2xhc3M9XCJjb250cm9sXCI+XG4gICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg9XCIxNlwiXG4gICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICAgICAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiMlwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibHVjaWRlIGx1Y2lkZS1yb3RhdGUtY2N3XCJcbiAgICAgICAgICAgICAgICAgICAgPjxwb2x5Z29uXG4gICAgICAgICAgICAgICAgICAgICAgICBwb2ludHM9XCIxOSwxMiA1LDIxIDUsMyBcIlxuICAgICAgICAgICAgICAgICAgICAgICAgaWQ9XCJwb2x5Z29uMVwiXG4gICAgICAgICAgICAgICAgICAgICAgICB0cmFuc2Zvcm09XCJtYXRyaXgoMC40ODk2NjM3MSwwLDAsMS4wMzIxMTg2LDIuMjYyNTksLTAuMzg1NDIzMTcpXCJcbiAgICAgICAgICAgICAgICAgICAgLz48cG9seWdvblxuICAgICAgICAgICAgICAgICAgICAgICAgcG9pbnRzPVwiNSwzIDE5LDEyIDUsMjEgXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlkPVwicG9seWdvbjJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNmb3JtPVwibWF0cml4KDAuNDg5NjYzNzEsMCwwLDEuMDMyMTE4NiwxMC44MzE0NiwtMC4zODU0MjMxNylcIlxuICAgICAgICAgICAgICAgICAgICAvPjwvc3ZnXG4gICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPHNwYW5cbiAgICAgICAgICAgICAgICBvbjpjbGljaz17KCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB0b2dnbGVFeHRyYSgnc2V0dGluZ3MnKVxuICAgICAgICAgICAgICAgIH19XG4gICAgICAgICAgICAgICAgY2xhc3M9XCJjb250cm9sXCJcbiAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICA8c3ZnXG4gICAgICAgICAgICAgICAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxuICAgICAgICAgICAgICAgICAgICB3aWR0aD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgaGVpZ2h0PVwiMTZcIlxuICAgICAgICAgICAgICAgICAgICB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcbiAgICAgICAgICAgICAgICAgICAgZmlsbD1cIm5vbmVcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2U9XCJjdXJyZW50Q29sb3JcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2Utd2lkdGg9XCIyXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCJcbiAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJsdWNpZGUgbHVjaWRlLXNldHRpbmdzLTJcIlxuICAgICAgICAgICAgICAgICAgICA+PHBhdGggZD1cIk0yMCA3aC05XCIgLz48cGF0aCBkPVwiTTE0IDE3SDVcIiAvPjxjaXJjbGVcbiAgICAgICAgICAgICAgICAgICAgICAgIGN4PVwiMTdcIlxuICAgICAgICAgICAgICAgICAgICAgICAgY3k9XCIxN1wiXG4gICAgICAgICAgICAgICAgICAgICAgICByPVwiM1wiXG4gICAgICAgICAgICAgICAgICAgIC8+PGNpcmNsZSBjeD1cIjdcIiBjeT1cIjdcIiByPVwiM1wiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgIDwvZGl2PlxuXG4gICAgPGRpdiBjbGFzcz1cInBvbW9kb3JvLWV4dHJhXCI+XG4gICAgICAgIHsjaWYgZXh0cmEgPT0gJ3Rhc2tzJ31cbiAgICAgICAgICAgIDxUYXNrc0NvbXBvbmVudCB7dGFza3N9IHt0cmFja2VyfSB7cmVuZGVyfSAvPlxuICAgICAgICB7OmVsc2UgaWYgZXh0cmEgPT0gJ3NldHRpbmdzJ31cbiAgICAgICAgICAgIDxUaW1lclNldHRpbmdzQ29tcG9uZW50IC8+XG4gICAgICAgIHsvaWZ9XG4gICAgPC9kaXY+XG48L2Rpdj5cblxuPHN0eWxlPlxuLmNvbnRhaW5lciB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgbWluLXdpZHRoOiAyMDBweDtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgaGVpZ2h0OiAxMDAlO1xufVxuLm1haW4ge1xuICAgIHdpZHRoOiAxMDAlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIHotaW5kZXg6IDI7XG59XG4udGltZXIge1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICB3aWR0aDogMTYwcHg7XG4gICAgaGVpZ2h0OiAxNjBweDtcbn1cblxuLnRpbWVyIHN2ZyB7XG4gICAgLXdlYmtpdC10cmFuc2Zvcm06IHJvdGF0ZSgtOTBkZWcpO1xuICAgIHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7XG4gICAgei1pbmRleDogMztcbn1cblxuLnRpbWVyLWRpc3BsYXkge1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBoZWlnaHQ6IDE2MHB4O1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgICB6LWluZGV4OiA0O1xuICAgIHBhZGRpbmc6IDMwcHg7XG59XG5cbi50aW1lci10ZXh0IHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBjb2xvcjogdmFyKC0tcG9tb2Rvcm8tdGltZXItdGV4dC1jb2xvcik7XG4gICAgZm9udC1zaXplOiAxLjFlbTtcbiAgICBmb250LXdlaWdodDogYm9sZDtcbiAgICBtYXJnaW4tYmxvY2stc3RhcnQ6IDFyZW07XG4gICAgbWFyZ2luLWJsb2NrLWVuZDogMS43NXJlbTtcbn1cblxuLnN0YXR1cyB7XG4gICAgZm9udC1zaXplOiAwLjdyZW07XG4gICAgZGlzcGxheTogZmxleDtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuLnN0YXR1cyBzcGFuIHtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG59XG4uY2lyY2xlX3RpbWVyIHtcbiAgICBzdHJva2U6IHZhcigtLXBvbW9kb3JvLXRpbWVyLWNvbG9yKTtcbn1cblxuLmNpcmNsZV9hbmltYXRpb24ge1xuICAgIHN0cm9rZS1kYXNoYXJyYXk6IDQ0MDsgLyogdGhpcyB2YWx1ZSBpcyB0aGUgcGl4ZWwgY2lyY3VtZmVyZW5jZSBvZiB0aGUgY2lyY2xlICovXG4gICAgc3Ryb2tlLWRhc2hvZmZzZXQ6IDQ0MDtcbiAgICBzdHJva2U6IHZhcigtLXBvbW9kb3JvLXRpbWVyLWVsYXBzZWQtY29sb3IpO1xuICAgIC8qIHRyYW5zaXRpb246IGFsbCAwLjJzIGxpbmVhcjsgKi9cbn1cblxuLmJ0bi1ncm91cCB7XG4gICAgbWFyZ2luLXRvcDogMXJlbTtcbiAgICBkaXNwbGF5OiBmbGV4O1xuICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgICB3aWR0aDogMTYwcHg7XG59XG5cbi5jb250cm9sIHtcbiAgICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5jb250cm9sOmhvdmVyIHtcbiAgICBvcGFjaXR5OiAwLjc7XG59XG5cbi5jb250cm9sIHN2ZzphY3RpdmUge1xuICAgIG9wYWNpdHk6IDAuNTtcbn1cblxuLnBvbW9kb3JvLWV4dHJhIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgICBtYXJnaW4tdG9wOiAycmVtO1xufVxuXG4uYnJlYXRoIHtcbiAgICB3aWR0aDogNXB4O1xuICAgIGhlaWdodDogNXB4O1xuICAgIG1hcmdpbi10b3A6IDVweDtcbiAgICBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7XG4gICAgcG9zaXRpb246IGFic29sdXRlO1xuICAgIGxlZnQ6IDU1cHg7XG4gICAgYmFja2dyb3VuZC1jb2xvcjogdmFyKC0tcG9tb2Rvcm8tdGltZXItZG90LWNvbG9yKTtcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XG4gICAgYW5pbWF0aW9uOiBibGluayAxcyBsaW5lYXIgaW5maW5pdGU7XG59XG5cbkBrZXlmcmFtZXMgYmxpbmsge1xuICAgIDAlLFxuICAgIDEwMCUge1xuICAgICAgICBvcGFjaXR5OiAxO1xuICAgIH1cbiAgICA1MCUge1xuICAgICAgICBvcGFjaXR5OiAwO1xuICAgIH1cbn1cbjwvc3R5bGU+XG4iLCAiPHNjcmlwdCBsYW5nPVwidHNcIj5cbmltcG9ydCB7IHNldHRpbmdzIH0gZnJvbSAnc3RvcmVzJ1xuaW1wb3J0IHsgc2V0VG9vbHRpcCwgTWVudSB9IGZyb20gJ29ic2lkaWFuJ1xuaW1wb3J0IFRpbWVyLCB7IHR5cGUgTW9kZSB9IGZyb20gJ1RpbWVyJ1xuXG5leHBvcnQgbGV0IHN0b3JlOiBUaW1lclxubGV0IHN0YXR1c2JhcjogSFRNTEVsZW1lbnRcbmxldCBtb2RlOiBNb2RlIHwgdW5kZWZpbmVkXG5cbmNvbnN0IHRvZ2dsZVRpbWVyID0gKCkgPT4ge1xuICAgIHN0b3JlLnRvZ2dsZVRpbWVyKClcbn1cblxuJDoge1xuICAgIGlmIChzdGF0dXNiYXIgJiYgbW9kZSAhPT0gJHN0b3JlLm1vZGUpIHtcbiAgICAgICAgbW9kZSA9ICRzdG9yZS5tb2RlXG4gICAgICAgIGNvbnN0IHRvb2x0aXAgPSBtb2RlID09PSAnV09SSycgPyAnV29yaycgOiAnQnJlYWsnXG4gICAgICAgIHNldFRvb2x0aXAoc3RhdHVzYmFyLCB0b29sdGlwLCB7IGRlbGF5OiAzMDAsIHBsYWNlbWVudDogJ3RvcCcgfSlcbiAgICB9XG59XG5cbmNvbnN0IGN0eE1lbnUgPSAoZTogTW91c2VFdmVudCkgPT4ge1xuICAgIGNvbnN0IG1lbnUgPSBuZXcgTWVudSgpXG4gICAgbWVudS5hZGRJdGVtKChpdGVtKSA9PiB7XG4gICAgICAgIGNvbnN0IHAgPSAkc3RvcmUucnVubmluZ1xuICAgICAgICAgICAgPyAnUGF1c2UnXG4gICAgICAgICAgICA6ICRzdG9yZS5pblNlc3Npb25cbiAgICAgICAgICAgICAgPyAnUmVzdW1lJ1xuICAgICAgICAgICAgICA6ICdTdGFydCdcbiAgICAgICAgaXRlbS5zZXRUaXRsZShwKS5vbkNsaWNrKCgpID0+IHtcbiAgICAgICAgICAgIHN0b3JlLnRvZ2dsZVRpbWVyKClcbiAgICAgICAgfSlcbiAgICB9KVxuXG4gICAgbWVudS5hZGRJdGVtKChpdGVtKSA9PiB7XG4gICAgICAgIGl0ZW0uc2V0VGl0bGUoJ1Jlc2V0Jykub25DbGljaygoKSA9PiB7XG4gICAgICAgICAgICBzdG9yZS5yZXNldCgpXG4gICAgICAgIH0pXG4gICAgfSlcblxuICAgIG1lbnUuYWRkSXRlbSgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCBtb2RlID0gYFN3aXRjaCAkeyRzdG9yZS5tb2RlID09PSAnV09SSycgPyAnQnJlYWsnIDogJ1dvcmsnfSBgXG4gICAgICAgIGl0ZW0uc2V0VGl0bGUobW9kZSlcbiAgICAgICAgaXRlbS5vbkNsaWNrKCgpID0+IHtcbiAgICAgICAgICAgIHN0b3JlLnRvZ2dsZU1vZGUoKVxuICAgICAgICB9KVxuICAgIH0pXG5cbiAgICBtZW51LmFkZFNlcGFyYXRvcigpXG5cbiAgICBtZW51LmFkZEl0ZW0oKGl0ZW0pID0+IHtcbiAgICAgICAgaXRlbS5zZXRUaXRsZSgnQXV0by1zdGFydCcpXG4gICAgICAgIGl0ZW0uc2V0Q2hlY2tlZCgkc2V0dGluZ3MuYXV0b3N0YXJ0KVxuICAgICAgICBpdGVtLm9uQ2xpY2soKCkgPT4ge1xuICAgICAgICAgICAgc2V0dGluZ3MudXBkYXRlKChzKSA9PiB7XG4gICAgICAgICAgICAgICAgcy5hdXRvc3RhcnQgPSAhcy5hdXRvc3RhcnRcbiAgICAgICAgICAgICAgICByZXR1cm4gc1xuICAgICAgICAgICAgfSlcbiAgICAgICAgfSlcbiAgICB9KVxuXG4gICAgbWVudS5hZGRJdGVtKChpdGVtKSA9PiB7XG4gICAgICAgIGl0ZW0uc2V0VGl0bGUoJ0NvbnRpbnVlIEFmdGVyIFplcm8nKVxuICAgICAgICBpdGVtLnNldENoZWNrZWQoJHNldHRpbmdzLmNvbnRpbnVlQWZ0ZXJaZXJvKVxuICAgICAgICBpdGVtLm9uQ2xpY2soKCkgPT4ge1xuICAgICAgICAgICAgc2V0dGluZ3MudXBkYXRlKChzKSA9PiB7XG4gICAgICAgICAgICAgICAgcy5jb250aW51ZUFmdGVyWmVybyA9ICFzLmNvbnRpbnVlQWZ0ZXJaZXJvXG4gICAgICAgICAgICAgICAgcmV0dXJuIHNcbiAgICAgICAgICAgIH0pXG4gICAgICAgIH0pXG4gICAgfSlcblxuICAgIG1lbnUuYWRkSXRlbSgoaXRlbSkgPT4ge1xuICAgICAgICBpdGVtLnNldFRpdGxlKCdTb3VuZCcpXG4gICAgICAgIGl0ZW0uc2V0Q2hlY2tlZCgkc2V0dGluZ3Mubm90aWZpY2F0aW9uU291bmQpXG4gICAgICAgIGl0ZW0ub25DbGljaygoKSA9PiB7XG4gICAgICAgICAgICBzZXR0aW5ncy51cGRhdGUoKHMpID0+IHtcbiAgICAgICAgICAgICAgICBzLm5vdGlmaWNhdGlvblNvdW5kID0gIXMubm90aWZpY2F0aW9uU291bmRcbiAgICAgICAgICAgICAgICByZXR1cm4gc1xuICAgICAgICAgICAgfSlcbiAgICAgICAgfSlcbiAgICB9KVxuXG4gICAgbWVudS5zaG93QXRNb3VzZUV2ZW50KGUpXG59XG5cbnNldFRvb2x0aXBcbjwvc2NyaXB0PlxuXG48IS0tIHN2ZWx0ZS1pZ25vcmUgYTExeS1uby1zdGF0aWMtZWxlbWVudC1pbnRlcmFjdGlvbnMgLS0+XG48IS0tIHN2ZWx0ZS1pZ25vcmUgYTExeS1jbGljay1ldmVudHMtaGF2ZS1rZXktZXZlbnRzIC0tPlxueyNpZiAkc2V0dGluZ3MudXNlU3RhdHVzQmFyVGltZXJ9XG4gICAgPHNwYW5cbiAgICAgICAgb246Y2xpY2s9e3RvZ2dsZVRpbWVyfVxuICAgICAgICBjbGFzcz1cInN0LXRpbWVyXCJcbiAgICAgICAgYmluZDp0aGlzPXtzdGF0dXNiYXJ9XG4gICAgICAgIG9uOmNvbnRleHRtZW51PXtjdHhNZW51fVxuICAgID5cbiAgICAgICAgPHNwYW4gc3R5bGU9XCJtYXJnaW4tcmlnaHQ6M3B4XCIgY2xhc3M9XCJpdGVtLWljb25cIj5cbiAgICAgICAgICAgIHsjaWYgJHN0b3JlLnJ1bm5pbmd9XG4gICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg9XCIxNlwiXG4gICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICAgICAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiMlwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibHVjaWRlIGx1Y2lkZS10aW1lclwiXG4gICAgICAgICAgICAgICAgICAgID48bGluZSB4MT1cIjEwXCIgeDI9XCIxNFwiIHkxPVwiMlwiIHkyPVwiMlwiIC8+PGxpbmVcbiAgICAgICAgICAgICAgICAgICAgICAgIHgxPVwiMTJcIlxuICAgICAgICAgICAgICAgICAgICAgICAgeDI9XCIxNVwiXG4gICAgICAgICAgICAgICAgICAgICAgICB5MT1cIjE0XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIHkyPVwiMTFcIlxuICAgICAgICAgICAgICAgICAgICAvPjxjaXJjbGUgY3g9XCIxMlwiIGN5PVwiMTRcIiByPVwiOFwiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICB7OmVsc2V9XG4gICAgICAgICAgICAgICAgPHN2Z1xuICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCJcbiAgICAgICAgICAgICAgICAgICAgd2lkdGg9XCIxNlwiXG4gICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjE2XCJcbiAgICAgICAgICAgICAgICAgICAgdmlld0JveD1cIjAgMCAyNCAyNFwiXG4gICAgICAgICAgICAgICAgICAgIGZpbGw9XCJub25lXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlPVwiY3VycmVudENvbG9yXCJcbiAgICAgICAgICAgICAgICAgICAgc3Ryb2tlLXdpZHRoPVwiMlwiXG4gICAgICAgICAgICAgICAgICAgIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIlxuICAgICAgICAgICAgICAgICAgICBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiXG4gICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibHVjaWRlIGx1Y2lkZS10aW1lci1vZmZcIlxuICAgICAgICAgICAgICAgICAgICA+PHBhdGggZD1cIk0xMCAyaDRcIiAvPjxwYXRoXG4gICAgICAgICAgICAgICAgICAgICAgICBkPVwiTTQuNiAxMWE4IDggMCAwIDAgMS43IDguNyA4IDggMCAwIDAgOC43IDEuN1wiXG4gICAgICAgICAgICAgICAgICAgIC8+PHBhdGhcbiAgICAgICAgICAgICAgICAgICAgICAgIGQ9XCJNNy40IDcuNGE4IDggMCAwIDEgMTAuMyAxIDggOCAwIDAgMSAuOSAxMC4yXCJcbiAgICAgICAgICAgICAgICAgICAgLz48cGF0aCBkPVwibTIgMiAyMCAyMFwiIC8+PHBhdGggZD1cIk0xMiAxMnYtMlwiIC8+PC9zdmdcbiAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICB7L2lmfVxuICAgICAgICA8L3NwYW4+XG4gICAgICAgIHskc3RvcmUucmVtYWluZWQuaHVtYW59XG4gICAgPC9zcGFuPlxuey9pZn1cblxuPHN0eWxlPlxuLml0ZW0taWNvbiB7XG4gICAgcGFkZGluZy10b3A6IDA7XG59XG4uc3QtdGltZXIge1xuICAgIGRpc3BsYXk6IGlubGluZS1mbGV4O1xuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG48L3N0eWxlPlxuIiwgIlxuICAgICAgICAgICAgICAgIGV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGlubGluZVdvcmtlcigpIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGJsb2IgPSBuZXcgQmxvYihbXCJcXFwidXNlIHN0cmljdFxcXCI7dmFyIGk9ITEsdCxmLG4scyxhPSExLGw9ZT0+e2kmJih0PT09dm9pZCAwPyh0PWUscz1lLHJlcXVlc3RBbmltYXRpb25GcmFtZShsKSk6KG4rPWUtcyxhP24+PTFlMyYmKHNlbGYucG9zdE1lc3NhZ2Uobiksbj0wKTpzZWxmLnBvc3RNZXNzYWdlKGUtcykscmVxdWVzdEFuaW1hdGlvbkZyYW1lKGwpLHM9ZSkpfTtzZWxmLm9ubWVzc2FnZT1hc3luYyh7ZGF0YTplfSk9PntlLnN0YXJ0PyhhPWUubG93RnBzLGl8fChpPSEwLG49MCxmPW5ldyBEYXRlKCkuZ2V0VGltZSgpLHJlcXVlc3RBbmltYXRpb25GcmFtZShsKSkpOihpPSExLHQ9dm9pZCAwLGY9dm9pZCAwLHM9dm9pZCAwKX07XFxuXCJdLCB7dHlwZTogJ3RleHQvamF2YXNjcmlwdCd9KVxuICAgICAgICAgICAgICAgICAgICBsZXQgdXJsID0gVVJMLmNyZWF0ZU9iamVjdFVSTChibG9iKVxuICAgICAgICAgICAgICAgICAgICBsZXQgd29ya2VyID0gbmV3IFdvcmtlcih1cmwpO1xuICAgICAgICAgICAgICAgICAgICBVUkwucmV2b2tlT2JqZWN0VVJMKHVybClcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHdvcmtlclxuICAgICAgICAgICAgICAgIH0iLCAiaW1wb3J0IFBvbW9kb3JvVGltZXJQbHVnaW4gZnJvbSAnbWFpbidcbi8vIEB0cy1pZ25vcmVcbmltcG9ydCBXb3JrZXIgZnJvbSAnY2xvY2sud29ya2VyJ1xuaW1wb3J0IHsgd3JpdGFibGUsIGRlcml2ZWQgfSBmcm9tICdzdmVsdGUvc3RvcmUnXG5pbXBvcnQgdHlwZSB7IFJlYWRhYmxlIH0gZnJvbSAnc3ZlbHRlL3N0b3JlJ1xuaW1wb3J0IHsgTm90aWNlLCBURmlsZSB9IGZyb20gJ29ic2lkaWFuJ1xuaW1wb3J0IExvZ2dlciwgeyB0eXBlIExvZ0NvbnRleHQgfSBmcm9tICdMb2dnZXInXG5pbXBvcnQgREVGQVVMVF9OT1RJRklDQVRJT04gZnJvbSAnTm90aWZpY2F0aW9uJ1xuaW1wb3J0IHR5cGUgeyBVbnN1YnNjcmliZXIgfSBmcm9tICdzdmVsdGUvbW90aW9uJ1xuaW1wb3J0IHR5cGUgeyBUYXNrSXRlbSB9IGZyb20gJ1Rhc2tzJ1xuXG5leHBvcnQgdHlwZSBNb2RlID0gJ1dPUksnIHwgJ0JSRUFLJ1xuXG5leHBvcnQgdHlwZSBUaW1lclJlbWFpbmVkID0ge1xuICAgIG1pbGxpczogbnVtYmVyXG4gICAgaHVtYW46IHN0cmluZ1xufVxuXG5jb25zdCBERUZBVUxUX1RBU0s6IFRhc2tJdGVtID0ge1xuICAgIGFjdHVhbDogMCxcbiAgICBleHBlY3RlZDogMCxcbiAgICBwYXRoOiAnJyxcbiAgICBmaWxlTmFtZTogJycsXG4gICAgdGV4dDogJycsXG4gICAgbmFtZTogJycsXG4gICAgc3RhdHVzOiAnJyxcbiAgICBibG9ja0xpbms6ICcnLFxuICAgIGNoZWNrZWQ6IGZhbHNlLFxuICAgIGRvbmU6ICcnLFxuICAgIGR1ZTogJycsXG4gICAgY3JlYXRlZDogJycsXG4gICAgY2FuY2VsbGVkOiAnJyxcbiAgICBzY2hlZHVsZWQ6ICcnLFxuICAgIHN0YXJ0OiAnJyxcbiAgICBkZXNjcmlwdGlvbjogJycsXG4gICAgcHJpb3JpdHk6ICcnLFxuICAgIHJlY3VycmVuY2U6ICcnLFxuICAgIHRhZ3M6IFtdLFxuICAgIGxpbmU6IC0xLFxufVxuXG5leHBvcnQgdHlwZSBUaW1lclN0YXRlID0ge1xuICAgIGF1dG9zdGFydDogYm9vbGVhblxuICAgIGNvbnRpbnVlQWZ0ZXJaZXJvOiBib29sZWFuXG4gICAgcnVubmluZzogYm9vbGVhblxuICAgIC8vIGxhc3RUaWNrOiBudW1iZXJcbiAgICBtb2RlOiBNb2RlXG4gICAgZWxhcHNlZDogbnVtYmVyXG4gICAgc3RhcnRUaW1lOiBudW1iZXIgfCBudWxsXG4gICAgaW5TZXNzaW9uOiBib29sZWFuXG4gICAgd29ya0xlbjogbnVtYmVyXG4gICAgYnJlYWtMZW46IG51bWJlclxuICAgIGNvdW50OiBudW1iZXJcbiAgICBkdXJhdGlvbjogbnVtYmVyXG59XG5cbmV4cG9ydCB0eXBlIFRpbWVyU3RvcmUgPSBUaW1lclN0YXRlICYge1xuICAgIHJlbWFpbmVkOiBUaW1lclJlbWFpbmVkXG4gICAgZmluaXNoZWQ6IGJvb2xlYW5cbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGltZXIgaW1wbGVtZW50cyBSZWFkYWJsZTxUaW1lclN0b3JlPiB7XG4gICAgc3RhdGljIERFRkFVTFRfTk9USUZJQ0FUSU9OX0FVRElPID0gbmV3IEF1ZGlvKERFRkFVTFRfTk9USUZJQ0FUSU9OKVxuXG4gICAgcHJpdmF0ZSBwbHVnaW46IFBvbW9kb3JvVGltZXJQbHVnaW5cblxuICAgIHByaXZhdGUgbG9nZ2VyOiBMb2dnZXJcblxuICAgIHByaXZhdGUgc3RhdGU6IFRpbWVyU3RhdGVcblxuICAgIHByaXZhdGUgc3RvcmU6IFJlYWRhYmxlPFRpbWVyU3RvcmU+XG5cbiAgICBwcml2YXRlIGNsb2NrOiBhbnlcblxuICAgIHByaXZhdGUgdXBkYXRlXG5cbiAgICBwcml2YXRlIHVuc3Vic2NyaWJlcnM6IFVuc3Vic2NyaWJlcltdID0gW11cblxuICAgIHB1YmxpYyBzdWJzY3JpYmVcblxuICAgIGNvbnN0cnVjdG9yKHBsdWdpbjogUG9tb2Rvcm9UaW1lclBsdWdpbikge1xuICAgICAgICB0aGlzLnBsdWdpbiA9IHBsdWdpblxuICAgICAgICB0aGlzLmxvZ2dlciA9IG5ldyBMb2dnZXIocGx1Z2luKVxuICAgICAgICBsZXQgY291bnQgPSB0aGlzLnRvTWlsbGlzKHBsdWdpbi5nZXRTZXR0aW5ncygpLndvcmtMZW4pXG4gICAgICAgIHRoaXMuc3RhdGUgPSB7XG4gICAgICAgICAgICBhdXRvc3RhcnQ6IHBsdWdpbi5nZXRTZXR0aW5ncygpLmF1dG9zdGFydCxcbiAgICAgICAgICAgIGNvbnRpbnVlQWZ0ZXJaZXJvOiBwbHVnaW4uZ2V0U2V0dGluZ3MoKS5jb250aW51ZUFmdGVyWmVybyxcbiAgICAgICAgICAgIHdvcmtMZW46IHBsdWdpbi5nZXRTZXR0aW5ncygpLndvcmtMZW4sXG4gICAgICAgICAgICBicmVha0xlbjogcGx1Z2luLmdldFNldHRpbmdzKCkuYnJlYWtMZW4sXG4gICAgICAgICAgICBydW5uaW5nOiBmYWxzZSxcbiAgICAgICAgICAgIC8vIGxhc3RUaWNrOiAwLFxuICAgICAgICAgICAgbW9kZTogJ1dPUksnLFxuICAgICAgICAgICAgZWxhcHNlZDogMCxcbiAgICAgICAgICAgIHN0YXJ0VGltZTogbnVsbCxcbiAgICAgICAgICAgIGluU2Vzc2lvbjogZmFsc2UsXG4gICAgICAgICAgICBkdXJhdGlvbjogcGx1Z2luLmdldFNldHRpbmdzKCkud29ya0xlbixcbiAgICAgICAgICAgIGNvdW50LFxuICAgICAgICB9XG5cbiAgICAgICAgbGV0IHN0b3JlID0gd3JpdGFibGUodGhpcy5zdGF0ZSlcblxuICAgICAgICB0aGlzLnVwZGF0ZSA9IHN0b3JlLnVwZGF0ZVxuXG4gICAgICAgIHRoaXMuc3RvcmUgPSBkZXJpdmVkKHN0b3JlLCAoJHN0YXRlKSA9PiAoe1xuICAgICAgICAgICAgLi4uJHN0YXRlLFxuICAgICAgICAgICAgcmVtYWluZWQ6IHRoaXMucmVtYWluKCRzdGF0ZS5jb3VudCwgJHN0YXRlLmVsYXBzZWQpLFxuICAgICAgICAgICAgZmluaXNoZWQ6ICRzdGF0ZS5jb3VudCA8PSAkc3RhdGUuZWxhcHNlZCxcbiAgICAgICAgfSkpXG5cbiAgICAgICAgdGhpcy5zdWJzY3JpYmUgPSB0aGlzLnN0b3JlLnN1YnNjcmliZVxuICAgICAgICB0aGlzLnVuc3Vic2NyaWJlcnMucHVzaChcbiAgICAgICAgICAgIHRoaXMuc3RvcmUuc3Vic2NyaWJlKChzdGF0ZSkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuc3RhdGUgPSBzdGF0ZVxuICAgICAgICAgICAgfSksXG4gICAgICAgIClcbiAgICAgICAgdGhpcy5jbG9jayA9IFdvcmtlcigpXG4gICAgICAgIHRoaXMuY2xvY2sub25tZXNzYWdlID0gKHsgZGF0YSB9OiBhbnkpID0+IHtcbiAgICAgICAgICAgIHRoaXMudGljayhkYXRhIGFzIG51bWJlcilcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgcmVtYWluKGNvdW50OiBudW1iZXIsIGVsYXBzZWQ6IG51bWJlcik6IFRpbWVyUmVtYWluZWQge1xuICAgICAgICBsZXQgcmVtYWluZWQgPSBNYXRoLmFicyhjb3VudCAtIGVsYXBzZWQpXG4gICAgICAgIGxldCBtaW4gPSBNYXRoLmZsb29yKHJlbWFpbmVkIC8gNjAwMDApXG4gICAgICAgIGxldCBzZWMgPSBNYXRoLmZsb29yKChyZW1haW5lZCAlIDYwMDAwKSAvIDEwMDApXG4gICAgICAgIGxldCBtaW5TdHIgPSBtaW4gPCAxMCA/IGAwJHttaW59YCA6IG1pbi50b1N0cmluZygpXG4gICAgICAgIGxldCBzZWNTdHIgPSBzZWMgPCAxMCA/IGAwJHtzZWN9YCA6IHNlYy50b1N0cmluZygpXG4gICAgICAgIGxldCBzaWduID0gZWxhcHNlZCA+IGNvdW50ID8gJy0nIDogJydcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIG1pbGxpczogcmVtYWluZWQsXG4gICAgICAgICAgICBodW1hbjogYCR7c2lnbn0ke21pblN0cn0gOiAke3NlY1N0cn1gLFxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSB0b01pbGxpcyhtaW51dGVzOiBudW1iZXIpIHtcbiAgICAgICAgcmV0dXJuIG1pbnV0ZXMgKiA2MCAqIDEwMDBcbiAgICB9XG5cbiAgICBwcml2YXRlIHRpY2sodDogbnVtYmVyKSB7XG4gICAgICAgIC8vIFRydWUgaWZmIHRoaXMgdGljaygpIGlzIHRoZSBvbmUgdGhhdCBjb21wbGV0ZWQgdGhlIHRpbWVyLlxuICAgICAgICBsZXQgdGltZXVwOiBib29sZWFuID0gZmFsc2VcbiAgICAgICAgbGV0IHBhdXNlOiBib29sZWFuID0gZmFsc2VcbiAgICAgICAgdGhpcy51cGRhdGUoKHMpID0+IHtcbiAgICAgICAgICAgIGlmIChzLnJ1bm5pbmcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCB0aW1lV2FzVXAgPSBzLmVsYXBzZWQgPj0gcy5jb3VudFxuICAgICAgICAgICAgICAgIHMuZWxhcHNlZCArPSB0XG4gICAgICAgICAgICAgICAgaWYgKHMuZWxhcHNlZCA+PSBzLmNvdW50ICYmICFzLmNvbnRpbnVlQWZ0ZXJaZXJvKSB7XG4gICAgICAgICAgICAgICAgICAgIC8vIE9ubHkgYWxsb3cgdGhlIHRpbWVyIHRvIGdvIG5lZ2F0aXZlIGlmIHRoZSB1c2VyXG4gICAgICAgICAgICAgICAgICAgIC8vIHJlcXVlc3RlZCB0aGF0IGFzIGEgZmVhdHVyZS5cbiAgICAgICAgICAgICAgICAgICAgcy5lbGFwc2VkID0gcy5jb3VudFxuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aW1ldXAgPSAhdGltZVdhc1VwICYmIHMuZWxhcHNlZCA+PSBzLmNvdW50XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHBhdXNlID0gdHJ1ZVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHNcbiAgICAgICAgfSlcbiAgICAgICAgaWYgKCFwYXVzZSAmJiB0aW1ldXApIHtcbiAgICAgICAgICAgIHRoaXMudGltZXVwKClcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgdGltZXVwKCkge1xuICAgICAgICBsZXQgYXV0b3N0YXJ0ID0gZmFsc2VcbiAgICAgICAgdGhpcy51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm5vdGlmeShzdGF0ZSlcbiAgICAgICAgICAgIGlmICghcy5jb250aW51ZUFmdGVyWmVybykge1xuICAgICAgICAgICAgICBjb25zdCBjdHggPSB0aGlzLmNyZWF0ZUxvZ0NvbnRleHQoc3RhdGUpXG4gICAgICAgICAgICAgIHRoaXMucHJvY2Vzc0xvZyhjdHgpXG4gICAgICAgICAgICAgIGF1dG9zdGFydCA9IHN0YXRlLmF1dG9zdGFydFxuICAgICAgICAgICAgICByZXR1cm4gdGhpcy5lbmRTZXNzaW9uKHN0YXRlKVxuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgLy8gT3RoZXJ3aXNlIG91ciBzZXNzaW9uIHdpbGwgZ2V0IGVuZGVkIGJ5IHRoZSB1c2VyIHZpYSBhIHJlc2V0KClcbiAgICAgICAgICAgICAgLy8gd2hlbiB0aGV5J3JlIGRvbmUuXG4gICAgICAgICAgICAgIHJldHVybiBzdGF0ZVxuICAgICAgICAgICAgfVxuICAgICAgICB9KVxuICAgICAgICBpZiAoYXV0b3N0YXJ0KSB7XG4gICAgICAgICAgICB0aGlzLnN0YXJ0KClcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgY3JlYXRlTG9nQ29udGV4dChzOiBUaW1lclN0YXRlKTogTG9nQ29udGV4dCB7XG4gICAgICAgIGxldCBzdGF0ZSA9IHsgLi4ucyB9XG4gICAgICAgIGxldCB0YXNrID0gdGhpcy5wbHVnaW4udHJhY2tlcj8udGFza1xuICAgICAgICAgICAgPyB7IC4uLnRoaXMucGx1Z2luLnRyYWNrZXIudGFzayB9XG4gICAgICAgICAgICA6IHsgLi4uREVGQVVMVF9UQVNLIH1cblxuICAgICAgICBpZiAoIXRhc2sucGF0aCkge1xuICAgICAgICAgICAgdGFzay5wYXRoID0gdGhpcy5wbHVnaW4udHJhY2tlcj8uZmlsZT8ucGF0aCA/PyAnJ1xuICAgICAgICAgICAgdGFzay5maWxlTmFtZSA9IHRoaXMucGx1Z2luLnRyYWNrZXI/LmZpbGU/Lm5hbWUgPz8gJydcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybiB7IC4uLnN0YXRlLCB0YXNrIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIHByb2Nlc3NMb2coY3R4OiBMb2dDb250ZXh0KSB7XG4gICAgICAgIGlmIChjdHgubW9kZSA9PSAnV09SSycpIHtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMucGx1Z2luLnRyYWNrZXI/LnVwZGF0ZUFjdHVhbCgpXG4gICAgICAgIH1cbiAgICAgICAgYXdhaXQgdGhpcy5sb2dnZXIubG9nKGN0eClcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RhcnQoKSB7XG4gICAgICAgIHRoaXMudXBkYXRlKChzKSA9PiB7XG4gICAgICAgICAgICBsZXQgbm93ID0gbmV3IERhdGUoKS5nZXRUaW1lKClcbiAgICAgICAgICAgIGlmICghcy5pblNlc3Npb24pIHtcbiAgICAgICAgICAgICAgICAvLyBuZXcgc2Vzc2lvblxuICAgICAgICAgICAgICAgIHMuZWxhcHNlZCA9IDBcbiAgICAgICAgICAgICAgICBzLmR1cmF0aW9uID0gcy5tb2RlID09PSAnV09SSycgPyBzLndvcmtMZW4gOiBzLmJyZWFrTGVuXG4gICAgICAgICAgICAgICAgcy5jb3VudCA9IHMuZHVyYXRpb24gKiA2MCAqIDEwMDBcbiAgICAgICAgICAgICAgICBzLnN0YXJ0VGltZSA9IG5vd1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcy5pblNlc3Npb24gPSB0cnVlXG4gICAgICAgICAgICBzLnJ1bm5pbmcgPSB0cnVlXG4gICAgICAgICAgICB0aGlzLmNsb2NrLnBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgICAgICBzdGFydDogdHJ1ZSxcbiAgICAgICAgICAgICAgICBsb3dGcHM6IHRoaXMucGx1Z2luLmdldFNldHRpbmdzKCkubG93RnBzLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIHJldHVybiBzXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBlbmRTZXNzaW9uKHN0YXRlOiBUaW1lclN0YXRlKSB7XG4gICAgICAgIC8vIHNldHVwIG5ldyBzZXNzaW9uXG4gICAgICAgIGlmIChzdGF0ZS5icmVha0xlbiA9PSAwKSB7XG4gICAgICAgICAgICBzdGF0ZS5tb2RlID0gJ1dPUksnXG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBzdGF0ZS5tb2RlID0gc3RhdGUubW9kZSA9PSAnV09SSycgPyAnQlJFQUsnIDogJ1dPUksnXG4gICAgICAgIH1cbiAgICAgICAgc3RhdGUuZHVyYXRpb24gPSBzdGF0ZS5tb2RlID09ICdXT1JLJyA/IHN0YXRlLndvcmtMZW4gOiBzdGF0ZS5icmVha0xlblxuICAgICAgICBzdGF0ZS5jb3VudCA9IHN0YXRlLmR1cmF0aW9uICogNjAgKiAxMDAwXG4gICAgICAgIHN0YXRlLmluU2Vzc2lvbiA9IGZhbHNlXG4gICAgICAgIHN0YXRlLnJ1bm5pbmcgPSBmYWxzZVxuICAgICAgICB0aGlzLmNsb2NrLnBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgIHN0YXJ0OiBmYWxzZSxcbiAgICAgICAgICAgIGxvd0ZwczogdGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKS5sb3dGcHMsXG4gICAgICAgIH0pXG4gICAgICAgIHN0YXRlLnN0YXJ0VGltZSA9IG51bGxcbiAgICAgICAgc3RhdGUuZWxhcHNlZCA9IDBcbiAgICAgICAgcmV0dXJuIHN0YXRlXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhc3luYyBub3RpZnkoc3RhdGU6IFRpbWVyU3RhdGUpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gdGhpcy5jcmVhdGVMb2dDb250ZXh0KHN0YXRlKVxuICAgICAgICBjb25zdCBsb2dGaWxlID0gYXdhaXQgdGhpcy5sb2dnZXIucmVzb2x2ZUxvZ0ZpbGUoY3R4KVxuICAgICAgICBjb25zdCBlbW9qaSA9IHN0YXRlLm1vZGUgPT0gJ1dPUksnID8gJ1x1RDgzQ1x1REY0NScgOiAnXHVEODNFXHVERDY0J1xuICAgICAgICBjb25zdCB0ZXh0ID0gYCR7ZW1vaml9IFlvdSBoYXZlIGJlZW4gJHtcbiAgICAgICAgICAgIHN0YXRlLm1vZGUgPT09ICdXT1JLJyA/ICd3b3JraW5nJyA6ICdicmVha2luZydcbiAgICAgICAgfSBmb3IgJHtzdGF0ZS5kdXJhdGlvbn0gbWludXRlcy5gXG5cbiAgICAgICAgaWYgKHRoaXMucGx1Z2luLmdldFNldHRpbmdzKCkudXNlU3lzdGVtTm90aWZpY2F0aW9uKSB7XG4gICAgICAgICAgICBjb25zdCBOb3RpZmljYXRpb24gPSAocmVxdWlyZSgnZWxlY3Ryb24nKSBhcyBhbnkpLnJlbW90ZVxuICAgICAgICAgICAgICAgIC5Ob3RpZmljYXRpb25cbiAgICAgICAgICAgIGNvbnN0IHN5c05vdGlmaWNhdGlvbiA9IG5ldyBOb3RpZmljYXRpb24oe1xuICAgICAgICAgICAgICAgIHRpdGxlOiAnUG9tb2Rvcm8gVGltZXInLFxuICAgICAgICAgICAgICAgIGJvZHk6IHRleHQsXG4gICAgICAgICAgICAgICAgc2lsZW50OiB0cnVlLFxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIHN5c05vdGlmaWNhdGlvbi5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKGxvZ0ZpbGUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLndvcmtzcGFjZS5nZXRMZWFmKCdzcGxpdCcpLm9wZW5GaWxlKGxvZ0ZpbGUpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHN5c05vdGlmaWNhdGlvbi5jbG9zZSgpXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgc3lzTm90aWZpY2F0aW9uLnNob3coKVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgbGV0IGZyYWdtZW50ID0gbmV3IERvY3VtZW50RnJhZ21lbnQoKVxuICAgICAgICAgICAgbGV0IHNwYW4gPSBmcmFnbWVudC5jcmVhdGVFbCgnc3BhbicpXG4gICAgICAgICAgICBzcGFuLnNldFRleHQoYCR7dGV4dH1gKVxuICAgICAgICAgICAgZnJhZ21lbnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKGxvZ0ZpbGUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLndvcmtzcGFjZS5nZXRMZWFmKCdzcGxpdCcpLm9wZW5GaWxlKGxvZ0ZpbGUpXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIG5ldyBOb3RpY2UoZnJhZ21lbnQpXG4gICAgICAgIH1cblxuICAgICAgICBpZiAodGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKS5ub3RpZmljYXRpb25Tb3VuZCkge1xuICAgICAgICAgICAgdGhpcy5wbGF5QXVkaW8oKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHVibGljIHBhdXNlKCkge1xuICAgICAgICB0aGlzLnVwZGF0ZSgoc3RhdGUpID0+IHtcbiAgICAgICAgICAgIHN0YXRlLnJ1bm5pbmcgPSBmYWxzZVxuICAgICAgICAgICAgdGhpcy5jbG9jay5wb3N0TWVzc2FnZSh7XG4gICAgICAgICAgICAgICAgc3RhcnQ6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGxvd0ZwczogdGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKS5sb3dGcHMsXG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgcmV0dXJuIHN0YXRlXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIHJlc2V0KCkge1xuICAgICAgICB0aGlzLnVwZGF0ZSgoc3RhdGUpID0+IHtcbiAgICAgICAgICAgIGlmIChzdGF0ZS5lbGFwc2VkID4gMCkge1xuICAgICAgICAgICAgICAgIHRoaXMubG9nZ2VyLmxvZyh0aGlzLmNyZWF0ZUxvZ0NvbnRleHQoc3RhdGUpKVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBzdGF0ZS5kdXJhdGlvbiA9XG4gICAgICAgICAgICAgICAgc3RhdGUubW9kZSA9PSAnV09SSycgPyBzdGF0ZS53b3JrTGVuIDogc3RhdGUuYnJlYWtMZW5cbiAgICAgICAgICAgIHN0YXRlLmNvdW50ID0gc3RhdGUuZHVyYXRpb24gKiA2MCAqIDEwMDBcbiAgICAgICAgICAgIHN0YXRlLmluU2Vzc2lvbiA9IGZhbHNlXG4gICAgICAgICAgICBzdGF0ZS5ydW5uaW5nID0gZmFsc2VcblxuICAgICAgICAgICAgaWYgKCF0aGlzLnBsdWdpbi50cmFja2VyIS5waW5uZWQpIHtcbiAgICAgICAgICAgICAgICB0aGlzLnBsdWdpbi50cmFja2VyIS5jbGVhcigpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmNsb2NrLnBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgICAgICBzdGFydDogZmFsc2UsXG4gICAgICAgICAgICAgICAgbG93RnBzOiB0aGlzLnBsdWdpbi5nZXRTZXR0aW5ncygpLmxvd0ZwcyxcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICBzdGF0ZS5zdGFydFRpbWUgPSBudWxsXG4gICAgICAgICAgICBzdGF0ZS5lbGFwc2VkID0gMFxuICAgICAgICAgICAgcmV0dXJuIHN0YXRlXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIHRvZ2dsZU1vZGUoY2FsbGJhY2s/OiAoc3RhdGU6IFRpbWVyU3RhdGUpID0+IHZvaWQpIHtcbiAgICAgICAgdGhpcy51cGRhdGUoKHMpID0+IHtcbiAgICAgICAgICAgIGxldCB1cGRhdGVkID0gdGhpcy5lbmRTZXNzaW9uKHMpXG4gICAgICAgICAgICBpZiAoY2FsbGJhY2spIHtcbiAgICAgICAgICAgICAgICBjYWxsYmFjayh1cGRhdGVkKVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHVwZGF0ZWRcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwdWJsaWMgdG9nZ2xlVGltZXIoKSB7XG4gICAgICAgIHRoaXMuc3RhdGUucnVubmluZyA/IHRoaXMucGF1c2UoKSA6IHRoaXMuc3RhcnQoKVxuICAgIH1cblxuICAgIHB1YmxpYyBwbGF5QXVkaW8oKSB7XG4gICAgICAgIGxldCBhdWRpbyA9IFRpbWVyLkRFRkFVTFRfTk9USUZJQ0FUSU9OX0FVRElPXG4gICAgICAgIGxldCBjdXN0b21Tb3VuZCA9IHRoaXMucGx1Z2luLmdldFNldHRpbmdzKCkuY3VzdG9tU291bmRcbiAgICAgICAgaWYgKGN1c3RvbVNvdW5kKSB7XG4gICAgICAgICAgICBjb25zdCBzb3VuZEZpbGUgPVxuICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLmFwcC52YXVsdC5nZXRBYnN0cmFjdEZpbGVCeVBhdGgoY3VzdG9tU291bmQpXG4gICAgICAgICAgICBpZiAoc291bmRGaWxlICYmIHNvdW5kRmlsZSBpbnN0YW5jZW9mIFRGaWxlKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgc291bmRTcmMgPVxuICAgICAgICAgICAgICAgICAgICB0aGlzLnBsdWdpbi5hcHAudmF1bHQuZ2V0UmVzb3VyY2VQYXRoKHNvdW5kRmlsZSlcbiAgICAgICAgICAgICAgICBhdWRpbyA9IG5ldyBBdWRpbyhzb3VuZFNyYylcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBhdWRpby5wbGF5KClcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0dXBUaW1lcigpIHtcbiAgICAgICAgdGhpcy51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICBjb25zdCB7IHdvcmtMZW4sIGJyZWFrTGVuLCBhdXRvc3RhcnQgfSA9IHRoaXMucGx1Z2luLmdldFNldHRpbmdzKClcbiAgICAgICAgICAgIHN0YXRlLndvcmtMZW4gPSB3b3JrTGVuXG4gICAgICAgICAgICBzdGF0ZS5icmVha0xlbiA9IGJyZWFrTGVuXG4gICAgICAgICAgICBzdGF0ZS5hdXRvc3RhcnQgPSBhdXRvc3RhcnRcbiAgICAgICAgICAgIGlmICghc3RhdGUucnVubmluZyAmJiAhc3RhdGUuaW5TZXNzaW9uKSB7XG4gICAgICAgICAgICAgICAgc3RhdGUuZHVyYXRpb24gPVxuICAgICAgICAgICAgICAgICAgICBzdGF0ZS5tb2RlID09ICdXT1JLJyA/IHN0YXRlLndvcmtMZW4gOiBzdGF0ZS5icmVha0xlblxuICAgICAgICAgICAgICAgIHN0YXRlLmNvdW50ID0gc3RhdGUuZHVyYXRpb24gKiA2MCAqIDEwMDBcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgcmV0dXJuIHN0YXRlXG4gICAgICAgIH0pXG4gICAgfVxuXG4gICAgcHVibGljIGRlc3Ryb3koKSB7XG4gICAgICAgIHRoaXMucGF1c2UoKVxuICAgICAgICB0aGlzLmNsb2NrPy50ZXJtaW5hdGUoKVxuICAgICAgICBmb3IgKGxldCB1bnN1YiBvZiB0aGlzLnVuc3Vic2NyaWJlcnMpIHtcbiAgICAgICAgICAgIHVuc3ViKClcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsICJpbXBvcnQgeyB0eXBlIFRpbWVyU3RhdGUsIHR5cGUgTW9kZSB9IGZyb20gJ1RpbWVyJ1xuaW1wb3J0ICogYXMgdXRpbHMgZnJvbSAndXRpbHMnXG5pbXBvcnQgUG9tb2Rvcm9UaW1lclBsdWdpbiBmcm9tICdtYWluJ1xuaW1wb3J0IHsgVEZpbGUsIE5vdGljZSwgbW9tZW50IH0gZnJvbSAnb2JzaWRpYW4nXG5pbXBvcnQgeyB0eXBlIFRhc2tJdGVtIH0gZnJvbSAnVGFza3MnXG5cbmV4cG9ydCB0eXBlIFRpbWVyTG9nID0ge1xuICAgIGR1cmF0aW9uOiBudW1iZXJcbiAgICBiZWdpbjogbnVtYmVyXG4gICAgZW5kOiBudW1iZXJcbiAgICBtb2RlOiBNb2RlXG4gICAgc2Vzc2lvbjogbnVtYmVyXG4gICAgdGFzazogVGFza0xvZ1xuICAgIGZpbmlzaGVkOiBib29sZWFuXG59XG5cbmV4cG9ydCB0eXBlIFRhc2tMb2cgPSBQaWNrPFxuICAgIFRhc2tJdGVtLFxuICAgIHwgJ2ZpbGVOYW1lJ1xuICAgIHwgJ3BhdGgnXG4gICAgfCAnbmFtZSdcbiAgICB8ICd0ZXh0J1xuICAgIHwgJ2Rlc2NyaXB0aW9uJ1xuICAgIHwgJ2Jsb2NrTGluaydcbiAgICB8ICdhY3R1YWwnXG4gICAgfCAnZXhwZWN0ZWQnXG4gICAgfCAnc3RhdHVzJ1xuICAgIHwgJ2NoZWNrZWQnXG4gICAgfCAnY3JlYXRlZCdcbiAgICB8ICdzdGFydCdcbiAgICB8ICdzY2hlZHVsZWQnXG4gICAgfCAnZHVlJ1xuICAgIHwgJ2RvbmUnXG4gICAgfCAnY2FuY2VsbGVkJ1xuICAgIHwgJ3ByaW9yaXR5J1xuICAgIHwgJ3JlY3VycmVuY2UnXG4gICAgfCAndGFncydcbj5cblxuZXhwb3J0IHR5cGUgTG9nQ29udGV4dCA9IFRpbWVyU3RhdGUgJiB7IHRhc2s6IFRhc2tJdGVtIH1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTG9nZ2VyIHtcbiAgICBwcml2YXRlIHBsdWdpbjogUG9tb2Rvcm9UaW1lclBsdWdpblxuXG4gICAgY29uc3RydWN0b3IocGx1Z2luOiBQb21vZG9yb1RpbWVyUGx1Z2luKSB7XG4gICAgICAgIHRoaXMucGx1Z2luID0gcGx1Z2luXG4gICAgfVxuXG4gICAgcHVibGljIGFzeW5jIGxvZyhjdHg6IExvZ0NvbnRleHQpOiBQcm9taXNlPFRGaWxlIHwgdm9pZD4ge1xuICAgICAgICBjb25zdCBsb2dGaWxlID0gYXdhaXQgdGhpcy5yZXNvbHZlTG9nRmlsZShjdHgpXG4gICAgICAgIGNvbnN0IGxvZyA9IHRoaXMuY3JlYXRlTG9nKGN0eClcbiAgICAgICAgaWYgKGxvZ0ZpbGUpIHtcbiAgICAgICAgICAgIGNvbnN0IGxvZ1RleHQgPSBhd2FpdCB0aGlzLnRvVGV4dChsb2csIGxvZ0ZpbGUpXG4gICAgICAgICAgICBpZiAobG9nVGV4dCkge1xuICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMucGx1Z2luLmFwcC52YXVsdC5hcHBlbmQobG9nRmlsZSwgYFxcbiR7bG9nVGV4dH1gKVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGxvZ0ZpbGVcbiAgICB9XG5cbiAgICBwdWJsaWMgYXN5bmMgcmVzb2x2ZUxvZ0ZpbGUoY3R4OiBMb2dDb250ZXh0KTogUHJvbWlzZTxURmlsZSB8IHZvaWQ+IHtcbiAgICAgICAgY29uc3Qgc2V0dGluZ3MgPSB0aGlzLnBsdWdpbiEuZ2V0U2V0dGluZ3MoKVxuXG4gICAgICAgIC8vIGZpbHRlciBsb2cgbGV2ZWxcbiAgICAgICAgaWYgKHNldHRpbmdzLmxvZ0xldmVsICE9PSAnQUxMJyAmJiBzZXR0aW5ncy5sb2dMZXZlbCAhPT0gY3R4Lm1vZGUpIHtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgLy8gZm9jdXNlZCBmaWxlIGhhcyB0aGUgaGlnaGVzdCBwcmlvcml0eVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBzZXR0aW5ncy5sb2dGb2N1c2VkICYmXG4gICAgICAgICAgICBjdHgudGFzay5wYXRoICYmXG4gICAgICAgICAgICBjdHgudGFzay5wYXRoLmVuZHNXaXRoKCdtZCcpXG4gICAgICAgICkge1xuICAgICAgICAgICAgY29uc3QgZmlsZSA9IHRoaXMucGx1Z2luLmFwcC52YXVsdC5nZXRBYnN0cmFjdEZpbGVCeVBhdGgoXG4gICAgICAgICAgICAgICAgY3R4LnRhc2sucGF0aCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGlmIChmaWxlICYmIGZpbGUgaW5zdGFuY2VvZiBURmlsZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmaWxlXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBmYWxsLXRocm91Z2hcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzZXR0aW5ncy5sb2dGaWxlID09PSAnTk9ORScpIHtcbiAgICAgICAgICAgIHJldHVyblxuICAgICAgICB9XG5cbiAgICAgICAgLy8gdXNlIGRhaWx5IG5vdGVcbiAgICAgICAgaWYgKHNldHRpbmdzLmxvZ0ZpbGUgPT09ICdEQUlMWScpIHtcbiAgICAgICAgICAgIHJldHVybiBhd2FpdCB1dGlscy5nZXREYWlseU5vdGVGaWxlKClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIHVzZSB3ZWVrbHkgbm90ZVxuICAgICAgICBpZiAoc2V0dGluZ3MubG9nRmlsZSA9PSAnV0VFS0xZJykge1xuICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHV0aWxzLmdldFdlZWtseU5vdGVGaWxlKClcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGxvZyB0byBmaWxlXG4gICAgICAgIGlmIChzZXR0aW5ncy5sb2dGaWxlID09PSAnRklMRScpIHtcbiAgICAgICAgICAgIGlmIChzZXR0aW5ncy5sb2dQYXRoKSB7XG4gICAgICAgICAgICAgICAgbGV0IHBhdGggPSBzZXR0aW5ncy5sb2dQYXRoXG4gICAgICAgICAgICAgICAgaWYgKCFwYXRoLmVuZHNXaXRoKCdtZCcpKSB7XG4gICAgICAgICAgICAgICAgICAgIHBhdGggKz0gJy5tZCdcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHV0aWxzLmVuc3VyZUZpbGVFeGlzdHModGhpcy5wbHVnaW4uYXBwLCBwYXRoKVxuICAgICAgICAgICAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChlcnJvciBpbnN0YW5jZW9mIEVycm9yKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBuZXcgTm90aWNlKGVycm9yLm1lc3NhZ2UpXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVMb2coY3R4OiBMb2dDb250ZXh0KTogVGltZXJMb2cge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgbW9kZTogY3R4Lm1vZGUsXG4gICAgICAgICAgICBkdXJhdGlvbjogTWF0aC5mbG9vcihjdHguZWxhcHNlZCAvIDYwMDAwKSxcbiAgICAgICAgICAgIGJlZ2luOiBjdHguc3RhcnRUaW1lISxcbiAgICAgICAgICAgIGVuZDogbmV3IERhdGUoKS5nZXRUaW1lKCksXG4gICAgICAgICAgICBzZXNzaW9uOiBjdHguZHVyYXRpb24sXG4gICAgICAgICAgICB0YXNrOiBjdHgudGFzayxcbiAgICAgICAgICAgIGZpbmlzaGVkOiBjdHguY291bnQgPD0gY3R4LmVsYXBzZWQsXG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIHRvVGV4dChsb2c6IFRpbWVyTG9nLCBmaWxlOiBURmlsZSk6IFByb21pc2U8c3RyaW5nPiB7XG4gICAgICAgIGNvbnN0IHNldHRpbmdzID0gdGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKVxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBzZXR0aW5ncy5sb2dGb3JtYXQgPT09ICdDVVNUT00nICYmXG4gICAgICAgICAgICB1dGlscy5nZXRUZW1wbGF0ZXIodGhpcy5wbHVnaW4uYXBwKVxuICAgICAgICApIHtcbiAgICAgICAgICAgIC8vIHVzZSB0ZW1wbGF0ZXJcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHV0aWxzLnBhcnNlV2l0aFRlbXBsYXRlcihcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLFxuICAgICAgICAgICAgICAgICAgICBmaWxlLFxuICAgICAgICAgICAgICAgICAgICBzZXR0aW5ncy5sb2dUZW1wbGF0ZSxcbiAgICAgICAgICAgICAgICAgICAgbG9nLFxuICAgICAgICAgICAgICAgIClcbiAgICAgICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICBuZXcgTm90aWNlKCdJbnZhbGlkIHRlbXBsYXRlJylcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKCdpbnZhbGlkIHRlbXBsYXQ6JywgZSlcbiAgICAgICAgICAgICAgICByZXR1cm4gJydcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIEJ1aWx0LWluIGxvZzogaWdub3JlIHVuZmluaXNoZWQgc2Vzc2lvblxuICAgICAgICAgICAgaWYgKCFsb2cuZmluaXNoZWQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gJydcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbGV0IGJlZ2luID0gbW9tZW50KGxvZy5iZWdpbilcbiAgICAgICAgICAgIGxldCBlbmQgPSBtb21lbnQobG9nLmVuZClcbiAgICAgICAgICAgIGlmIChzZXR0aW5ncy5sb2dGb3JtYXQgPT09ICdTSU1QTEUnKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGAqKiR7bG9nLm1vZGV9KCR7bG9nLmR1cmF0aW9ufW0pKio6ICR7YmVnaW4uZm9ybWF0KFxuICAgICAgICAgICAgICAgICAgICAnSEg6bW0nLFxuICAgICAgICAgICAgICAgICl9IC0gJHtlbmQuZm9ybWF0KCdISDptbScpfWBcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHNldHRpbmdzLmxvZ0Zvcm1hdCA9PT0gJ1ZFUkJPU0UnKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgZW1vamkgPSBsb2cubW9kZSA9PSAnV09SSycgPyAnXHVEODNDXHVERjQ1JyA6ICdcdUQ4M0VcdURENjQnXG4gICAgICAgICAgICAgICAgcmV0dXJuIGAtICR7ZW1vaml9IChwb21vZG9ybzo6JHtsb2cubW9kZX0pIChkdXJhdGlvbjo6ICR7XG4gICAgICAgICAgICAgICAgICAgIGxvZy5kdXJhdGlvblxuICAgICAgICAgICAgICAgIH1tKSAoYmVnaW46OiAke2JlZ2luLmZvcm1hdChcbiAgICAgICAgICAgICAgICAgICAgJ1lZWVktTU0tREQgSEg6bW0nLFxuICAgICAgICAgICAgICAgICl9KSAtIChlbmQ6OiAke2VuZC5mb3JtYXQoJ1lZWVktTU0tREQgSEg6bW0nKX0pYFxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICByZXR1cm4gJydcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsICIvKipcbiAqIE1peGtpdCBTb3VuZCBFZmZlY3RzIEZyZWUgTGljZW5zZVxuICogUG9zaXRpdmUgbm90aWZpY2F0aW9uXG4gKiBodHRwczovL21peGtpdC5jby9mcmVlLXNvdW5kLWVmZmVjdHMvbm90aWZpY2F0aW9uL1xuICovXG5leHBvcnQgZGVmYXVsdCAnZGF0YTphdWRpby9vZ2c7YmFzZTY0LFQyZG5Vd0FDQUFBQUFBQUFBQUNKd3dMTUFBQUFBSjRQQWY4QkhnRjJiM0ppYVhNQUFBQUFBa1NzQUFBQUFBQUFnTFVCQUFBQUFBQzRBVTluWjFNQUFBQUFBQUFBQUFBQWljTUN6QUVBQUFDMkhMbUxFVUgvLy8vLy8vLy8vLy8vLy8vLy8vOEhBM1p2Y21KcGN3MEFBQUJNWVhabU5UZ3VOell1TVRBd0FRQUFBQ0FBQUFCbGJtTnZaR1Z5UFV4aGRtTTFPQzR4TXpRdU1UQXdJR3hwWW5admNtSnBjd0VGZG05eVltbHpKVUpEVmdFQVFBQUFKSE1ZS2thbGN4YUVFQnBDVUJuakhFTE9hK3daUWt3Umdod3lURnZMSlhPUUlhU2dRb2hiS0lIUWtGVUFBRUFBQUlkQmVCU0Vpa0VJSVlRbFBWaVNneWM5Q0NHRWlEbDRGSVJwUVFnaGhCQkNDQ0dFRUVJSUlZUkZPV2lTZ3lkQkNCMkU0ekE0RElQbE9QZ2NoRVU1V0JDREowSG9JSVFQUXJpYWc2dzVDQ0dFSkRWSVVJTUdPZWdjaE1Jc0tJcUN4REM0Rm9RRU5TaU1ndVF3eU5TREMwS0ltb05KTmZnYWhHZEJlQmFFYVVFSUlZUWtRVWlRZ3daQnlCaUVSa0ZZa29NR09iZ1VoTXRCcUJxRUtqa0lINFFnTkdRVkFKQUFBS0NpS0lxaUtBb1FHcklLQU1nQUFCQkFVUlRIY1J6SmtSekpzUndMQ0ExWkJRQUFBUUFJQUFDZ1NJcWtTSTdrU0pJa1daSWxXWklsV1pMbWlhb3N5N0lzeTdJc3l6SVFHcklLQUVnQUFGQlJERVZ4RkFjSURWa0ZBR1FBQUFpZ09JcWxXSXFsYUlybmlJNEloSWFzQWdDQUFBQUVBQUFRTkVOVFBFZVVSTTlVVmRlMmJkdTJiZHUyYmR1MmJkdTJiVnVXWlJrSURWa0ZBRUFBQUJEU2FXYXBCb2d3QXhrR1FrTldBUUFJQUFDQUVZb3d4SURRa0ZVQUFFQUFBSUFZU2c2aUNhMDUzNXpqb0ZrT21rcXhPUjJjU0xWNWtwdUt1VG5ubkhQT3llYWNNYzQ1NTV5aW5Ga01tZ210T2VlY3hLQlpDcG9KclRubm5DZXhlZENhS3EwNTU1eHh6dWxnbkJIR09lZWNKcTE1a0pxTnRUbm5uQVd0YVk2YVM3RTU1NXhJdVhsU20wdTFPZWVjYzg0NTU1eHp6am5ubk9yRjZSeWNFODQ1NTV5b3ZibVdtOURGT2VlY1Q4YnAzcHdRempubm5IUE9PZWVjYzg0NTU1d2dOR1FWQUFBRUFFQVFobzFoM0NrSTB1ZG9JRVlSWWhveTZVSDM2REFKR29PY1F1clI2R2lrbERvSUpaVnhVa29uQ0ExWkJRQUFBZ0JBQ0NHRkZGSklJWVVVVWtnaGhSUmlpQ0dHR0hMS0thZWdna29xcWFpaWpETExMTFBNTXNzc3M4dzY3S3l6RGpzTU1jUVFReXV0eEZKVGJUWFdXR3Z1T2VlYWc3UldXbXV0dFZKS0thV1VVZ3BDUTFZQkFDQUFBQVJDQmhsa2tGRklJWVVVWW9ncHA1eHlDaXFvZ05DUVZRQUFJQUNBQUFBQUFFL3lITkVSSGRFUkhkRVJIZEVSSGRIeEhNOFJKVkVTSlZFU0xkTXlOZE5UUlZWMVpkZVdkVm0zZlZ2WWhWMzNmZDMzZmQzNGRXRllsbVZabG1WWmxtVlpsbVZabG1WWmxpQTBaQlVBQUFJQUFDQ0VFRUpJSVlVVVVrZ3B4aGh6ekRub0pKUVFDQTFaQlFBQUFnQUlBQUFBY0JSSGNSekprUnhKc2lSTDBpVE4waXhQOHpSUEV6MVJGRVhUTkZYUkZWMVJOMjFSTm1YVE5WMVRObDFWVm0xWGxtMWJ0blhibDJYYjkzM2Y5MzNmOTMzZjkzM2Y5MzFkQjBKRFZnRUFFZ0FBT3BJaktaSWlLWkxqT0k0a1NVQm95Q29BUUFZQVFBQUFpdUlvanVNNGtpUkpraVZwa21kNWxxaVptdW1abmlxcVFHaklLZ0FBRUFCQUFBQUFBQUFBaXFaNGlxbDRpcWg0anVpSWttaVpscWlwbWl2S3B1eTZydXU2cnV1NnJ1dTZydXU2cnV1NnJ1dTZydXU2cnV1NnJ1dTZydXU2cnV1NnJndUVocXdDQUNRQUFIUWtSM0lrUjFJa1JWSWtSM0tBMEpCVkFJQU1BSUFBQUJ6RE1TUkZjaXpMMGpSUDh6UlBFejNSRXozVFUwVlhkSUhRa0ZVQUFDQUFnQUFBQUFBQUFBekpzQlRMMFJ4TkVpWFZVaTFWVXkzVlVrWFZVMVZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZVM1RORTBUQ0ExWkNRQ1FBUUNRRUZNdExjYWFDWXNrWXRKcXE2QmpERkxzcGJGSUttZTF0OG94aFJpMVhocUhsRkVRZTZra1k0cEJ6QzJrMENrbXJkWlVRb1VVcEpoaktoVlNEbElnTkdTRkFCQ2FBZUJ3SEVDeUxFQ3lMQUFBQUFBQUFBQ1FOQTNRUEErd05BOEFBQUFBQUFBQUpFMERMRThETk04REFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBRURTTkVEelBFRHpQQUFBQUFBQUFBRFFQQS93UEJId1JCRUFBQUFBQUFBQUxNOEROTkVEUEZFRUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBRURTTkVEelBFRHpQQUFBQUFBQUFBQ3dQQS93UkJIUVBCRUFBQUFBQUFBQUxNOERQRkVFUE5FREFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQVFBQUFRNEFBQUVHQWhGQnF5SWdDSUV3QndTQklrQ1pJRXpRTklsZ1ZOZzZiQk5BR1NaVUhUb0drd1RRQUFBQUFBQUFBQUFBQWtUWU9tUWRNZ2lnQkowNkJwMERTSUlnQUFBQUFBQUFBQUFBQ1Nwa0hUb0drUVJZQ2thZEEwYUJwRUVRQUFBQUFBQUFBQUFBRFBOQ0dLRUVXWUpzQXpUWWdpUkJHbUNRQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFJQUFBWWNBQUFDRENoREJRYXNpSUFpQk1BY0RpS1pRRUFnT000bGdVQUFJN2pXQllBQUZpV0pZb0FBR0JabWlnQ0FBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBZ0FBQmh3QUFBSU1LRU1GQnF5RWdDSUFnQndLSXBsQWNleExPQTRsZ1VreWJJQWxnWFFQSUNtQVVRUkFBZ0FBQ2h3QUFBSXNFRlRZbkdBUWtOV0FnQlJBQUFHeGJFc1RSTkZrcVJwbWllS0pFblRQRThVYVpybmVaNXB3dk04enpRaGlxSm9taEJGVVRSTm1LWnBxaW93VFZVVkFBQlE0QUFBRUdDRHBzVGlBSVdHckFRQVFnSUFISXBpV1pybWVaNG5pcWFwbWlSSjB6eFBGRVhSTkUxVFZVbVNwbm1lS0lxaWFacW1xcklzVGZNOFVSUkYwMVJWVllXbWVaNG9pcUpwcXFycXd2TThUeFJGMFRSVjFYWGhlWjRuaXFKb21xcnF1aEJGVVRSTjAxUk5WWFZkSUlxbWFacXFxcXF1QzBSUEZFMVRWVjNYZFlIbmlhSnBxcXFydWk0UVRkTlVWVlYxWFZrR21LWnBxcXJyeWpKQVZWWFZkVjFYbGdHcXFxcXU2N3F5REZCVjEzVmRXWlpsQUs3cnVySXN5d0lBQUE0Y0FBQUNqS0NUakNxTHNOR0VDdzlBb1NFckFvQW9BQURBR0tZVVU4b3dKaUdrRUJyR0pJUVVRaVlscGRKU3FpQ2tVbElwRllSVVNpb2xvNVJTYWlsVkVGSXBxWlFLUWlvbGxWSUFBTmlCQXdEWWdZVlFhTWhLQUNBUEFJQXdSaW5HR0hOT0lxUVVZODQ1SnhGU2lqSG5uSk5LTWVhY2M4NUpLUmx6ekRubnBKVE9PZWVjYzFKSzVweHp6amtwcFhQT09lZWNsRkpLNTV4elRrb3BKWVRPUVNlbGxOSTU1NXdUQUFCVTRBQUFFR0NqeU9ZRUkwR0ZocXdFQUZJQkFBeU9ZMW1hNW5taWFKcVdKR21hNTNtZUtKcW1Ka21hNW5tZUo0cXF5Zk04VHhSRjBUUlZsZWQ1bmlpS29tbXFLdGNWUmRNMFRWVlZYYklzaXFacG1xcnF1akJOMDFSVjEzVmRtS1pwcXFycnVpNXNXMVZWMVhWbEdiYXRxcXJxdXJJTVhOZDFaZG1XZ1N5N3J1emFzZ0FBOEFRSEFLQUNHMVpIT0NrYUN5dzBaQ1VBa0FFQVFCaURrRUlJSVdVUVFnb2hoSlJTQ0FrQUFCaHdBQUFJTUtFTUZCcXlFZ0JJQlFBQWpMSFdXbXV0dGRaQVo2MjExbHBycllETVdtdXR0ZFphYTYyMTFscHJyYlhXVW11dHRkWmFhNjIxMWxwcnJiWFdXbXV0dGRaYWE2MjExbHBycmJYV1dtdXR0ZFphYTYyMTFscHJyYlhXV211dHRkWmFheTJsbEZKS0thV1VVa29wcFpSU1NpbWxsRkpLQlFENlZUZ0ErRC9Zc0RyQ1NkRllZS0VoS3dHQWNBQUF3QmlsR0hNTVFpbWxWQWd4NXB4MFZGcUxzVUtJTWVja3BOUmFiTVZ6emtFb0laWFdZaXllY3c1Q0tTbkZWbU5SS1lSU1Vrb3R0bGlMU3FHamtsSktyZFZZakRHcHBOWmFpNjNHWW94SktiVFVXb3N4RmlOc1RhbTEyR3Fyc1JoamF5b3R0Qmhqak1VSVgyUnNMYWJhYWczR0NDTmJMQzNWV21zd3hoamRXNHVsdHBxTE1UNzQybElzTWRaY0FBQjNnd01BUklLTk02d2tuUldPQmhjYXNoSUFDQWtBSUJCU2lqSEdHSFBPT2Vla1VvdzU1cHh6RGtJSW9WU0tNY2FjY3c1Q0NDR1VqREhtbkhNUVFnZ2hoRkpLeHB4ekVFSUlJWVNRVXVxY2N4QkNDQ0dFRUVvcG5YTU9RZ2doaEJCQ0thV0RFRUlJSVlRUVNpaWxwQlJDQ0NHRUVFSUlxYVNVUWdnaGhGSkNLQ0dWbEZJSUlZUVFRaWtscEpSU0NpR0VVa0lJb1lTVVVrb3BoUkJDQ0tXVWtsSktLYVVTU2drbGhCSlNLU21sRkVvSUlaUlNTa29wcFZSS0NhR0VFa29wSmFXVVVrb2hoQkJLS1FVQUFCdzRBQUFFR0VFbkdWVVdZYU1KRng2QVFrTldBZ0JrQUFDUW9wUlNLUzFGZ2lLbEdLUVlTMFlWYzFCYWlxaHlERkxOcVZMT0lPWWtsb2d4aEpTVFZETG1GRUlNUXVvY2RVd3BCaTJWR0VMR0dLVFlja3VoY3c0QUFBQkJBSUNBa0FBQUF3UUZNd0RBNEFEaGN4QjBBZ1JIR3dDQUlFUm1pRVREUW5CNFVBa1FFVk1CUUdLQ1FpNEFWRmhjcEYxY1FKY0JMdWppcmdNaEJDRUlRU3dPb0lBRUhKeHd3eE52ZU1JTlR0QXBLblVnQUFBQUFBQU5BUEFBQUpCY0FCRVIwY3hoWkdoc2NIUjRmSUNFaUl5UUNBQUFBQUFBR1FCOEFBQWtKVUJFUkRSekdCa2FHeHdkSGg4Z0lTSWpKQUVBZ0FBQ0FBQUFBQ0NBQUFRRUJBQUFBQUFBQWdBQUFBUUVUMmRuVXdBQXdLNEFBQUFBQUFDSnd3TE1BZ0FBQUVYblBBZENLL1V0S1Nzc01Dc3JOamMrOWUzdTdmc3JQajgvL3dmL0Flei9BUDhDUGtGQi93TDQ4L1AzOWZEL0F1cm82ZlhyNnVydzVlZnQvUER2NituajRPdnY3dXZ2bkVZZmRsNmZSQjlPTHJib0I4QXdGV2czTERpS2FyVGR0bmlJb1NCSXBBSEVob05TdzkvK2gxampBekoyTFBHVVdJZis0dmFsOUcwb0RXUEhFaytKZGZndmJqK1V2aHBLdkFBaUFBQkdvUms0T0Nra3gxeFZWZFdpb29iYTFNRnNOTzFXc1FJZ1U4SE1hREFLSTBhcG1Pa3NETUlpVFRwTjB6Uk4welNkVHFmcE5FMlNwRW1UVGxxeHdZQndVWmJGcUJKVk9rbEVnc0JMZk1LT1pFS2tFRkNta01rSGlPcVpVQ3JGdVF6UXM1SXF4ZzAyQ29VZGFuSWowaUlBeTJPTEVBQkJ1U1FDSkpId2lGSWcreDkwY2RiTzJQWWlqa0Rwc25KWG50MWJ0UHFUQWNZVHhMUmFZOUJUeDQwVXNwZUgrTDBiYmJVT2NyZWgxT25CQVdDY2FWbFJhZ3hnQ3gxb3Nza0l4cTV0NWM5UEVHZUcrOHF6ZEdtRzFRZytGQXdIbk1KQkJkekVUK0dnQ2k3K1cyUUFER01GaWhxbVJXdENlNzBwSXFESW9kQUd6OEYrS3Z2TkJHS0J3SmtBcEVLZjRqaDhLdlFwanFQZHhRWXhnUUtnZHF0YUVZVGlRMkJkL1haWnVrR1IrSXVJa2REY213TzB3b0VsOTIrSkErdTB1SkZxQXpoWkFjQllJNGpTZExxU0syUVNnY2Q0dkg4bXA2L1R0MGJtTHJZQXJNSVJ4VzFYNFlqaTJoZUFJR1lGb2dRelUxVVZJRkUwUVNEZ0FSTXloZ1Btb3AvcTlzajJUWWE4emc2MHdza0FEclFWanB0dzlHZGsxRTBBbGdRS1JLeFkxV3lpdzlYQVJVQ1IwVGl5TEttYVRrUXowZVN2T0hTYktobXN3dkVpdmwrSjQwVzUyS0tYQUpWVUFVZ3dzUW1tME9sWnhlbE9zUmhYcmRacEZiSGFSYmNOb3FjMHhNTHBBRjQ4Rms0SDhPS3J0TUNSS2dBV3c5RndGSld3aXRRa1dJcEJKM0YzaTBoRFI0L2IwS1R1UHJ6RUdYb044aHBubURYd1BvQ0JEbElnQ2tCRkZWU2owMHVOSWtTcDRXT3lyelZKMHVTNnFpaVBheHRKTHlyRjV2NzI5Qy81QSt6TTJVcmpyTzdNMlVyanJGMVhLNG9JaHFrQ3hZckZHbk8va0cyNzNXNWJWTnZ0ZGt1azM0NzdKL0orSWUrVDJEL2o2NDZNRHdFczIyRkp1T1c2YkljbDRaYnIxbThUajFQS3hEbzRHRlpNQiszMmhLWkxRZ1ZFa0pKMVFpUW1RVlI2aTJXdkZNLy9GT2ZRYjFXVkZwMktTbE05QVpySlJTaCtNc05WUVNIOHE5a0prY2xGS0g0eXcxVkJJZnlyMlFueEpiT3FLQlZGR1ZrM3MxYVVSU1VsSWUzcFpCQjJBVGlKK2FwSk1EaXBUVlVrUmdBUnNGaGpBWU14WXNWWWkyTFVXcU5Zd2FLaWlBcWdvSTZHQ2lBQVFpUmVDUU9pWWVDWXFLUktwOXFLUnBzQ0FLSGlFNGtqeG9JaWU4UUtRcVFRV1luR0JnQlEvUXN0TGY0RTFJRXhZUmpHS1FpUnB6MkVJbFRUZGxOd0NzQUlYOVYvbExaQ3dhWUNjNElpa1pLcVRuVURWUUFBMXdFUWtIeFZkSkpRMWFhcG92TTRtQkNNQWJqVGkrblJiVHVwSXFxVTBxTERjSk9iRDN1bE1oRHVBbXY2ekI0T1RMZ212bVMzUmphQUljeGNld0I4eWdnS0hqcVd1TExHZXZHeW5kQlh6MG5rTFhRc2NXV045ZUpsTzZHdm5wUEkyN2xwQjZ3TWlLaFRGNWd3NktKdUdRa0FPR3pZaEp5dWtxQ0pobktzWEFRQUVDd09JbFlMR0dxb2FRSVlhNjAxMWdwZ1ZTMEFBQUFBZ05vd3JLQ2lPQ0pXQlFBQTJmRktORVlKRlEzaXdtaGlRc2VTa01BSkE5bkVSWTJRRUNBZ3lTK0JNUUFvakVzMEpnQ1ZibERTRXpZZ1I1V0lZeXdEMkh0djBJWktVVks2MVRvaFVpQUNDd0dnRU9JNnBlMlc2clNWdGtvZGt6UUFIU0dRMGtqYnFVNVYwNWEwS2tRS1lBTUVXSittK2xYWVFNdk9iUUdxdjVUb2ZsUTZOMGZuN28xQ2t3WmVWcEFJRzBNRllMWUJQaW1XdU8yNUlQeW1hTHFNVjhqUGsyS0oyNTRMd20rS3BzdDRoZng4WHBOUms1RWh3RW9IQUpqQ09pcDFDd0NBdytIVGxkaEltTFFwRm5PNUVBREFLQWdpRnF1Z0FsQVdnS2l4QWdBS0FEYTdvOFZCQUVDQlVERUpGWTA0WVh3UUd4T2pJQklmUnVJakFYYU01VWEzRTZWTkFRQ0VLaXgwaWdhQVFoc0NBR0NJalUxZ0lhdUJMZ1JRZkRSUnhWckNBUGl0Q0FBUXhDY1NZNEIrQUJCZ1FTUW1QazRKWXlJSUFBQUFISVRPZ0VQRk9sNEVCc3VzUEJFT29EbkFCYUNrbTdad3ZhU3FJMVF5eDdhQmVYUEduMXU3enRDUTBHZ000bENmVjVFSmNLVHNPZ0FhWnFQUEFIQVlod0hJQUg0WjFtYmFrbnE3QjVocGlHSmNJUHRmbW8yWnQ2VFY3Z0ZtYXFJWUY4aCs1elZsdFNhUXdFb0hBSmpDT211eUJBQVNEbWZTS2dFbStaQlVyb29BRURWWURNYUFHZ1VnU3NDb2dnSUFBS2lLcUFHZ0tLQ1FVSkdZeEtPSlJNSlFPQXpDU0JBZmpWTnNIRVkwMms2M0tpRUFRREZUTEJVOUFGeEZBQUNBUklrUDdQZW9LSHNBa1U2aWFadE9HeUVZSllNQkRJa2tGSmk0MEFDYlFJU1NFaGgvNEFCdFNTWk1FSTBKNWFpd1FFcE14SUlCTGdCdVNaSG9hdER0UnR1a0pLcndBdUJBb0lta3F1blprWW9LWWpEazdjMWc2RzF6TE5oa0J6WUFaZkg0TnVCb1FsQlRqWXFoQVdzQU50YklGYkw2QXpETzc2dVpta2NLN3d2c1hHamtDbG45QVJqbjk5Vk13eU9GOXdWMk5ueUFtbXFsdHBKRlJDVldKaTYyQlZZR3BOb2FZQlVJRkk2aVRwUUpBQWtuZVdWdEtsZFZCSUNLTlVhTmlGV2pHSFVFRTNFd0hleFcwMnFhcHRXMEd4WkhpeUdHaUJnaXFLcGlqS0JHQkFRVlFGRFVwbllWYTBXTXRTZ28wQ1E2b1JJS1d0eTRVd0pBYUZkbWFLWGJJelJ0cFVITkhnQ0FpVVFTdDQzVXl3NVNyVloxVkxjc1dpVUlCcUp0ZXZSc2draUtRSjUwUk9mVExlZ2tnUUM0cWlwUVRkUDA2Qmx2QmlNMnNZeVdBT3lySzArMTV5Z0kycVVBcnJuemVTdFR6ck83Sk9TOUM5QWxyOWo3SjFEUDA4Q21OQWNFTlFFQUROc1hPK3lHN1lzZGRpdkhoQVZUS0JCTXhjRlJyUUtHS0FKeE1zTmJpZTEvaEF4WEgvMlJpcEFCQlJSZEtJbmdyWW91bEVUd1Z2MVZrcllZQWsyN2dWVk5TUmdUbTVoRTR5R0lNN2F3R3EzYmRydHBFaGVSREVHbkU5VlcxWTVsOHA1aVJrZlFvbmtBRk52WnRzeTRZanZibGhtM2NtNGlnUUFOaUVwSExnQTRZcmRac0pzbTRtZzRJbUlGTE1iN01WaHhBWG1aU0ZTMmpUa3FMWWcwZWpBZ0tiNW5xbFFCQk9FRjNTZnBndkNDN3BOMEsvY0ZrNHBnQVVXZHNzZ0ZBSnVKbzlVd0ViR1pCaWhHeEloSUVsWHBRZHE3WlR0dDBTak5yYlEwNkNFbGJCU3Zyb29BT2duZXdQVC81cjE4UnJ1RndkTlJxNVBnRFV6L2I5N0xaN1JiR0R3ZHRmcUJVcEZGR1ZuSjJtd0xJNzFPV2RRUkFPTEJKSGJBOFVwZ0E2YnlCekE5QU1RUkREbUNZWFhLUmFCVzFScHJMYXBHVGNNd0hTMk9hblVFQjR2ZFlvd0JSVVd4VmxRRlFGUVFkYlFpYWxwVUZDd1d3elJGVkFBQVZGVFVaamZzcGlFQ0tnZ0EzU0J0VUtGcEtVM1Nzd2t3TklobVBZakxVa0ZSSFpXaTlLeEdCRkt4b3d3Tk1na1RKeHJqd01JbUE4Q0czcTltRUFtMUFZOWdFaHFCQlVaSkVlQWloWHYwRmdrT0JEcFUvMUl0REFEdHV1VG9CdVhMZlltdWJmakxoZWc2MGdDSzZiL1ROcW9xaUxSMnVDQ2dnSjBCQUpBc2xKalQzU2dkUUZoaVIyZ1ZOZzVRQUw0NXpzZXBYLzRmM1hEbWFKbzl2dlJ5eE5ybU9CK25mdmwvZE1PWm8ybjIrTkxMRVdzMzJONnVUS2luVGdsRVdSUVBMRUMvcFQ0d2d3VmdEUlMxR1FBMGhhMEZHTlFWbUtrM0FBQXNEd2lwV3dRUUExR2JDWGFiV2h4RUxCWmpGQVJyVUl0VkZEWEFVQVVBQUVBZERMRWpBb0NJUmRWUlVjQXdGQkJSVVFGRUFhdGlWUUhBRVZNQUVBQUFBQUIxdER1SU1SWUFBQ0NoRkNHQnd6QmlHZEZEVEFxZ3BIcTA3dXh0d2hTQk9RU09jVndRamJHRlFNV1dvRjBOeDE3WVh0bXJxcE5xQXdETkJ6Ny94cGpFZ0FFZ1RnQUNLRUdwVjZGUjNaQ0twSzNuTWdNbWc5THExRmRhZXdLWXBsRXdBQ0FBWkJ6RUoreFJBUUFFakdNN0ZBRGVLQjRtZDQxTC9zakhVZnhNazBWeW8zaVkzRFV1K1NNZlIvRXpUUmJKNXpWWlQxa0NXVmJ5Q2dNQTFGYVM2UTBUd0JxSVNnS2NZdTRWc0xVQkFJZ2tSWXEyQUloQmpRRkV3YWlvS0lKZ09LaWdBQUNBaW9vUkFFQXRqcWFqS1FvS1lLekJpQUFBQUFCZ1E4UVlLd0FBQUlRNGtjU0VvWU13Q0dPRCtKZ2dHZ0NKaENKMFFLZE5RUWdBQUFERVN6clUycUJJWEFnR0VKam9lU3RndGVHT1Z4aUp4b1RDQUFFTng2c04vYklCQUFXQWJmaDUraWtTQUxneTZZWFdtbWVnRC9YaVB1L2hYOUdXdE4yU2t0eFdCR0JkTFFDNDVMbGdiOEM0clpBQkFBQ01GQmQyVlFFQVVHZ2RBRjU0SFdBdEY4K2pLMlpJT2xjN1RaTng0WFdBdFZ3OGo2NllJZWxjN1RSTnhqZGdWaHBaMUF1SWF1RU5pS2dGSmkrUUFXeTB3U2tacVBNV0FDdGNwSzRFTUNLZ1lzSGk0S0NnRG82R0tXb0VNU3FBcWpXaXFLb2d4b2dDSUNDQ2FSV2JEUUJWRTNHd29JSUFWdE5BQVVBQkFBQVZBTU51Sm9vZ3hKRzRXSUYwdkltT0FnQVEwWmpZUktJSUFBQUlsVkJZS1FPb2JvOG1RRlhKQ0lBQ1d3NFRqNDJFZ1NWUXlIWjdHUk92bUtSbkd3RGlhcUFKQkNRNnVwMUlna1R3QUFBQUFFaVFPRkN0dnRNaUdRVjJIMENxYlF6TUhvN2FVU1Z3QkJzRkNqd3FpRURpTmhDVlBpRVk2NUE1cStsR2dwalE0REpDZ05rTDVhcmFwUE9PQWJhNDNhQmN4Ujh3dkx4Ky9CRHlzbFJaM0c1UXJ1SVBHRjVlUDM0SWVWbXFmTWdpaXpvWlJhV0dhclcvL1V5czJzUzZRQXQ4YmdIWUVIQ0xnNXBZa3dFQUZNS3FiZ1VDRm1NRndZcFZiSVlLRm92YTdIWkhxMVZOMHpSdE5ndXFhcHFPaGswTUZGRERicW9Bb0NLWXFncWdnZ0txZG91SmdTSVl0UllFUVFFWUg0L1lnQ1JOdDFXMWJPK0c2ckFDQUJDYklHRk12R3pUSUkwRzJkcGhmSWhrRVJmRmdpWWlHcEJ1cFprejltRW5xdENCVWNoMDBrM2JvUlFBQUFBbTZ2aHVxejg2N2JhbFZRbHdOSTQrakYyNEZ2VHo2N0oyMHVxL1lRY2NEZ1VZUDc5ZlIxT0QvYXdDaFFDN0tTQUFnMEdPNzdTaEJGRE9Tc3Vud3lEeERqWUE3RndvcTl5L3BPNWNLS3ZjdjZSakcwakN6QWlvYXBoV1ZPSmpsR2hNNGlGM01FbTYzVTZUVk51UlFCQVhFMHAxa3pUemhpdERWdjl1SzNWRkF3SUUyd1ZmZmc1VXdYYkJsNWVDK21lOVNhUkE4WlV4QVVnQ29DSWlZaTBtSUJaQlRVRWd3SW80UGhxYkU5MjJpb2hOR0J2aXQwUkt4SmZDTzVpcmFxdHRBUXpoQlYxK2xoTkRlRUdYbitYRXlyMFpUSUxpRy9vU0FxQTJ3eFNyMVdxQ2FiR0Rpb0RGd1g2MFJTUXhJV0RGSmlZVVNOeG5weWhWZ1lodjNSL1JJQTRaZXRrZGlNMC80SmtJdmxPb0g2MFVJV1c2N0E3RTVoOXdUUVR2TGRTUHhwQXlmTWlLbW1wWlRZV2FpbDZmeFRzcGF3T0VtdENjQlRxbFRDdkhITlpJV1RjQmdBamhxcXdBUkxGR1JhdzFGckRhN2VCbzJHMFdBeXdZTlVhc2loVXNLSUFhUksyeFJnWEFLQzR1RWpVQWFDcElwNnRVc1lDODBrR0FFT0NFa1lUR2d3K0NUVHl1Z2xLcTM5dWYxU2VNU244c00wZjFwVkl4aGVWQWxtVkdBQ3V3Z0p2bG1oSUVOdkt1MHhMTmpRRjFFRUtIaVZHVUlCb2dMRzJuU2lvRnFvUk1sRHJnYUNZQm1nck1OSENkTFhRQ0FCbEhNRTZYVGdRYm9KdkZBZlRyU0RjaVRaVk9XMlZ5aDBLcHRPMDFFS0JBQzN2L2tjZXRmSWZvdmlQR3hnQytLYmJrZWwyN1IzVUV0eHJ4VTFNaUEyeUtMYmxlMSs1UkhjR3RSdnpVbE1nQU56QStSRmtMcUNxZ0RXZGxBRkJSRzgyVm1BVXd3eVI4NEFtaUJ5U0hOWW5hTWdGQWhEQlhCV0E2R21LWXFvcWFWZ3VxMW9nQ3FGRUxpRHBhVFRVRUFBQUFVQkF4Rmt5N2lJRW9DQ0FBWU5ndGRzT0tSVkUxQkVjREFCUlJFVENJSWdqRWhva21CbUtDbUtnZ0RnSElrR2dDWkJrd0FEZzJrVkJHQVVsYm9lblJMWWczTkUwc2ZHNlJCd2tCYWI0cGlRTFZNejJyVytrMFVBU1pEUzNnTDRHN2VnWkNTcW1YK2dEUWVBY3dlMFdMbEVtTEFrOEZWKy90T09wRWtsL0poSEkzTkZRSXJpR0lBZXJ5enNPTzJlWmdyclExQUI0WlZzemtEdUo4N0dKRVBpRUZWWTRNSzJaeUIzRStkakVpbjVDQ0tqOW9JeWFBcTBqMGdHcWRETUJaQmRyWm5JUU5FajdKVmxiWTlESUJSQjZSSW9CaVlyRWhGb3VvT0ZyVTBUQk5xeUVpQ0lZRlUreXFGZ0F4VFFRRU5XQlZRUUVRQUFCRHJLYUFvQ2pxZ0FBZ0RuYlRZZ29BQWdDZ3FCSVZZQWtBSUQ2TWlZbENGRDRscWtsWGg2VGxNQUFRbHlBK1FDQUFDTjRaSW5WYjZlOEl2Nll4VVJFQUJod29NVEc4czdkYnMvbGtFSURDU2xkSlNkTlRVVlZuQkFpYS9WU0JLN1RPZ0FzQW1QdEtJcUJnWUNJQ1pBQWtZMHUyNDZVd1hrUWtBb3lRcTJpbmc2UHJHaG1BcUIrUkRtM0xEcmtTQUg0NHplcGVYbjhPaXBHcm8wdUJGUStuV2QzTDY4OUJNWEoxZENtdzRvMUZ2RVhVUkFCWjRZRVdRS1JWUURaWExVRFdKbHViSERiYlRnQkZKQmRqZ1FpbWFSaFlyS29Zam9JRkxDQ0lFU01JQXFoWUZSUVVBRVZRdXdFQUFJQVlZaE1EdzdTckJSQUJBT3lHbW9vaEFLQklURXhVam84TlFzSUlBRmJpQ2VKbEFEQTBTS1ZVMmg0TjlCVUFITzlYNTF5Y2J3aEp6NTVOQ21oVjBWV1VibWNSa0lUb3NTK2RqTGNmQUFLQVVMNFNhYXBUQ1VVakFBSW9QWStHTUpkV0N5eEZBTmlIOEVleHk3RU9nRkFGdW4zM0syMUlxdHVtR2hKKzR4aGIyY2ZhY0djUllBUFFjc2Y1SGZxMFRWTjBrYk1qQXo0NHpabHFDZkFlTkxPTERyMGtKakU0elpscUNmQk9OTE9MRHIwa0pqRWZ3QzhBQVBxd1Y4R0V5WmJrd3lhSllMTnRrQ05FcWlRSGR0TzBZeGlvUlFWVVVRR1FLS2pOTUd4V1ZBRUFBQkJESEEwSFEwUkV4YWFtZ0FLV1lrTEh4RmttR2swa0VCcU5WbWN1QVZETmhDb0FESWtLakFGMHVtMDFpWWt3dEN6WlFaaG9EQUM4UGhDZ21xNTBBbEFBUm9vVEV0QlJGQWc5VXlua1pURmJjRzJEQXRWMGVqYXFpbzVLUWtwK0NZRFJKcVdhdHUxQTBDRUF3TDMwQ0Vub3FNQkZuUUVDS0d5UXh3emgzQ3NZRElMUE8vMGc2VGJwVVNwdHRaWFVNRG9oVFVscHdKVUdzZ0JzdVRyaU5WVXBxdWtLQWg0L2hBSyt1TTJZL2J6K1BneW4xdEFYK1pLd3hPSTJZL2J6K3Zzd25GcERYK1JMd2hMbkh3QUFBR0FPbGxVd0cvdGlBWkkzNWJqQ1ZZUzVLa0NSQUFCS0FJQUFxTnJGWmhFQUFCQnd0RG1hcUFHcUlJQUNnWEUwTG1FUUd6Z20xZ2tpaVNUR2R1akEyQUkwaXM1TUx3V0FpWmxSQWxJS3ZVRUZKSUFBRXlhSXN3QUNOQWtoQlVFUWJ3UG9JZ2tVQlZWdFQ1b3FGejVXQUxvbHFFdWQwc1RRakJZS3BlM1pMZjNxRkFRVTRDTDZRbjJ2QW1jTkFGUmZXZWhUb29NRUNsSGd2eFVEWUVlVk1IRWkySUFkQUdpSVdFU3BaeGNUSEVvR0RHTUQ4dUxGZE9ZeFNwYUlZQ0ZpdGtJSElHK3hXalZvY0JtQ3o2VWhBLzUzemNyRkJlUk1EQ2RYRnhGUDBZcC8xNnhjWEVET3hIQnlkUkh4RksxNGZnSUF6RUV3T2JseFpUbkh3bWFCS3FsaUFTb0pFQUFLSUZoTUJ4WEFFSnNoVmhFQUFHS0lKV0UwaUVRY3hFU1VTRnhVUVJnYndRNHcwcUJJalZFQ0tGTFZTMEJ4TVpHSUFRRUl3S0VTbFJFQUFFRENTSlFZYnRQQUExZ1l3bmdrSFBjdTBoQWxrbENBRVFBVUZhVmJSUTBFOUtlTlZVbUs2dGxWTkhBSlNEM0tLbFNsRVUwa2dHZENZdEVab3BxVllaTmNHMFNXSElkNUVVd1ZPdUFBa1BlcDdvc3ZZdnl6QWZBVmFFQU8xYmxhcFRwRlUxWDg4OEF5MjZLUUcyQnlnR0sranBTWERVVlNDYnFxVndWVkFKNkhIZlNMQzlSOTZXN3Z5Z0d1U041MTBDOHVVUGVodTcwckI3Z2k1eGNBZ0duQkF3R1FURmNDa2sxQlpXVXhDNXRkRUN0dUNtRUVVQ1FBQUxGYUxhWUJBQUFBcWc0cUFBQUFLb1podHlxb0NLSmlVME5VRkJFMTFYQklSUUVFRklhUlNDS3hzVUVZSVRaQlFvSklKQzR1WWxuR0dJMDBzZFRyQVlRMFV3VUFBTVE0amhnVkNIQXFiZ2NvSUdFb2d3R0RrRTZUcWpTUUYvZ3NBVUVxZW1xcXJWVFRZRzd2MnpTZ0htMDFGeHpPQUo5MjdDOFdWUVVBNEczSHNIT0cvU3NCeUNyR0N5dEY2aHdsbzBJdWpGU3Vwa2VRNWRRcWxQMG9xaFNCMFBMd3hKcTAwdDFVaWtxb3B1cnZjaFBpK240a0JMY05JUllMajZLaVNnMGhQdTgrSHVrbCsrSUZjajRNazFCUExnSVE2U1g3NGdWeVBneVRVRTh1QW5EK0FBQWdzdzZBR3hLcllDYnF3SldWazV3cFlFV1lJeFVncWdBQmdHQXdxZ0FBZ0ttb0FRQUFBQ0lHVmhYaytJUjJJaEFFVWhBR1RreFVRaVl3RG9UR1ZHY2h0QUJDbUdzUUFFQ1l3UEZ4Um9BVTFWUzM3WkZHcWRzMldiV2RIbzBvcWtwUmxDNVJjVGJPQVZnWlVtMVNXalNkRXB3Y0I2UDJGM0pKcFlXUUlaaHpVZEExUzRkUklLK0pxRkowTklWRmp3V0tJUnB0NUtkSlNYYmlVaWdEUUZwNWQ4aGZpakY3cmx0Qk1CR1F6YUNwWFJIaDBxdTZkV0xhM25DRUFpRWpmRXV0bHR0MXpIcUhTQllBdmdqbXA5MDdtSGt3Ykx4eEFJdGdmdHE5ZzVrSHc4WWJCM0JlMEVZZkFNQWJvQWF3Q2laalQxcFp6REdIeTNLa0tnSllCS3VwZ0tvRk5ZRUtBQUFRRlJRQUFBQkVIVzJPcG9JQ3drUmlZMGdBOFNTSWtFQ1JDSWs2RElEQUFFSXhOMmdFQUFBQUVJMlBKa1pDd0FBMmlpUlV4Q0NobzFBcWlnZ1NpY1FEMkNCb1JqSDdJOXZCRjlxa20xVGJUYWNiMHY4aEZoYjZlTk9Yc2JSekVnQURpaWVVQnhNREtPQ2FoYlRvRTE5K0tNSmViMHQzZzBCaGtGQUFCa0NBUkRKN1hoZy9YRkhpZmp4SUdraXlJbVNyN2M1QTNWa24yWjlWSEh4UUJ6WUFKc2ZpQm9veDU4VlFBQjdaSmFmZE41ajlZdGhWK0tkTEJDYXlTMDY3YnpEN3hiQ3I4RStYQ016NWlxalVBUlNSUUdRMUFHY1ZpRmlGeGFTVFRjeGh5Skt5aWxVUndLcUtHRUF3S0FEV1dJc0NBQUFBWURoYVRRQUZzVG9hcGlFQ0VDYU1LaVltZ0hoRll4T0ZJQklHaElvM3RnMEFqb3NsRUFnQUFNVVNsNGlCek9aRUJlSmpZaFdDQVFEczNWUWRRQzZmUkl4c3kzRklCRDBOSFdxSUFxcG5FOTU4YlhxTkE5cndJUzF4SUJ3WllyRjh3Uy9YNGdNQm9Ua1dqSlpLV3Ayb0NNeUFuZG1IYUNya2pxdUZ3N1pLOGtrR1hHZ0EzZjN3ME1mS3ZpeThEVXBzaXpPQXdZRUJqQXdQSElKUWF0SUF2b2ZOMU1VRlBpODEyYmlzRjFqWncyYnE0Z0tmbDVwc1hOWUxyTnpvWTM4Q0FEd1FBTUcwdWExTk9XNlNtT1hLcWdpZ29xbzJOZFRSVkJVSEZKR0FBQUN3cUYwQkFBQVF3K0pndDBLODRpS0JpUVRSYUdBTUdvUzVHWUJVVElVV2dDQklKQ1plQUFBQWdJTEVSR01UcUFZMmtVclB0QTFWcFBzQ2pBUEhZUXdZQVFIZEptbkxKb0JPWHhkVTIxYlBkRHZ3QnprbVFLRmJTZmUyWm1nRXNQZnNyOTJCVVJzYU80RU14VXBKTmRFdEVkUkFRdEFPSFVsVk5kMEMwQXdpSUh6RUxYMWF3ZFNybVA1VUhnSEExM3F5ZHdhaEhuUHA5ZWpKVTlmOU8rRUR3MGNXYUpBcDBpRzB2ZXk3enVTaXEzV2RZZ00rOXh6U2t3dm9iRFJIZFlFbWtNNXp6eUU5dVlET1JYTjBMdElFMHVIOEFnQXdDUThNUUp0Vk1LdXkxbTdGWElqbEVPYktDbENVQUZBUVhCK3plQUJBQUV5eG15SUFBQUFxYWhjQkFBQUVROVFDQk5GNEVzUUJvY0l3R3NRbkNFTkh3aEFnREkxaUtveGFRQ0l0VFJXUndSRlYycDZoU2taS0Z2dkZGK1phcit4VFg5VGxBL0h2U2hQUmR0Sk5LbG83NTBwQWFEdUZqQWREQUFiNmhRMFFnWXFPSkVsRk1vRFpZdUZpcmkvZnBSZXU3VzJER2hoV3BRZy9WdU9sS05lQzZ3MndSMzhPUUtsRFV3TGZMZEtLaFA0RjNMWnBtNnFDMGpJWkFvWk1NSlkrNHQyb0hiNUxIRkVBM2diTm0yWUYxUmJGaUZ6a0MwRzBRZk9tV1VHMVJqRWlGL2xDMEhBYkVHOVNiUUNxUE5BRENDWUlodW13TnEwT0xGZk1sU09BbXVvQWlJcXExYXpVV0ZWUXdCcTFBQUNtYVRFVUFBQkFFSEZRQUFCQTdBNk9ZcWdUajRsZzRrTkZqUVNnTUpIRVJHVUFBU0swU09BZ0VncmxVd3RwdWdHcWdtcUs2SVRDWnRSdEpnOVZwWTFFSjFYUzJHdEtSSlUwZWlMeXlvU1VRSU9WcE5KMnRWS28rRnhBVTRTWVNLbE9XMmxSVFlBaWRBc09Dekc0amhCd1ZRQ0I1dnFyV0h1bjIxWEtCdk9EMndvQ1JFZXlhQWpSUjNTY2k5ZS9UVEczVFlJRzNZZkEzdndGZDdaSlAzMVUzY2NaL3RZY05NMEZiSjg0VGxjZFE0blE0YTA1YUpvTDJMNDRUcGNkUTRuUTRYd282eTBLSUFLMkRmRWdtYktUMW9CVmppRldaRlVzd2hveEFJQ3hLZ0xZSGV4MlZVQkFBQUJWUjBjN1FFaXM0Mk1TeEVmaWczZ25takNJVFJCS1lZUklHSlVDQVdsN3BnVUFBQ0tNU1ZTUUFqajM1YTQwM1E4UUZsSGliQUFRZTNVY01UTEdocjBQVGRPQmREcE5RbUtIR2hlQVFyb3AwcWxxaXlJZEE4NGNyMHQxU0NHVUV5b0NmZmhNbFo1NWpIaXBLNXVOYTBJQmNNcEhmS0kyTlA4bmxvaG9UekJJZGh0d1pvem9RMjlFb2tNallpMG1vTWJjUU43WmdJUWtFcnNtM2tXTGpiZ2RXZ0FCL2tlMTIrd0Z2aTZhR1lWNnpKTTBmMVM3elY3ZzY2S1pVYWpIUEVselBqTHJyU2NDaU1EMjRZRUU2REdkTnEyczNLWUdPTUpjRllreFlvd0ZFTVFLb0JoWTdRb0FBSURkMGFvQUFBQ0lhUmNGd0lwUklnRUVPRDVPU2hpUkNSeUpBSUVCQUVDUlNJSklyQUVIWUFrbkpoSURwbzl0cUc3UGJsdEJTSXN2NVdreUlRN3lhYVhWcG0zMVRKTlNldS9JQ3BqU1EzNWxMdXFCcURMNWhlbUlVaHo5WWdod1p5TFRvWlFxVFhWRHhOZDhyQUxDbENRZUlNSVdRNTgvVDVtbWdXcVNRbnBvQmpkWXBnRzZ6Zko5NHFuSzZ3NU5jY292azVGb1ZESkdNOEVZbXVra3JwbHF5SDBzV1JRd0FBNEFmcGpsNXRVSGJIOFlaaERxMFVsd21PWG0xUWRzZnhobUVPclJTWEIrQVFEWU5zeEJzRElBMUdTbWFaTnpMc2NzbHRXQUtnTElDZ0FBTlFTeENnQUFBSWlESWdJQUFJQ0tpZ0tKQkZISFdMSVVqVXMwTm9qWUFvTkRTVkcxZW9OT0J5QzB3aUFCSUlpTlNZd0Y0TUVNR0NtSVJoT0RnUFo1SmsyVGROb0FFTlRMZnNrRmxMVEE4VVRMbDNOK0s2Q2Y4Q1BjYXFvZ3dWWTRDc1QwRlYwR0JCcUlZMTh5SnhFdlJIcFpmNGVTZ2RDQjBBQ1lCVUNQVjM2SE9OcDdIbTJJR2U3ekZpQW9FSmlPZUtvVUhSSzBUZnlDWHYwMHpaaVpiY2dHQUhaYWV5MHVBcFltQUI2NHRaYlQ5NkIxY2J3akYvS0xaQUszMW5MNkhyUXVqbmZrUW42UnpQa0RBQUJaTndFZTZBTWswMmJUSnN1NUxEYkE1U0pJQWRRQUFGQmpyS0lBQUFDb0thSUFBQUJxVVJ5dGdFS0x1RVFjSkxRaVJJakd4WVpSeTQ1SHhncUtLdlVhQUtrMzZnQUFRQ1NTZUV5aVZ0cGNWS1dxZW5aS0ZWYTdEQ0toWndta0RQaFNicS9WWkprRDJ0S0pkTnFlS3FsVkNGcm1ERm91VEJvRnpHMERBVlFnWHYwT29DbGtKTDBWY3pWTjc0Z2JweEhXVWhBY0NtQ0NRSVYrN0taRG9TUlJQZE1xeFpzMmdKOFZVRFlLQnJCU3lSTVRPVTlXMjFVbTB5QzJHM3RwSXFkV1p3TVlBTDZIRGViVkMreTY5TGVKbGswRVpROGJ6S3NYMkhYcGJ4TXRuZ2pLK1FNQUFGa3RBTTRxbURHNW5UYmxaQldxaWxXTUFLSUFTQUJpT05zaUFBQUFJTmd0NGloWTBWQk9ORDZJVGFnZ05sYlJlTVdGa1NnaFVZY0NCUVZMQVFoTUxLUUVBS0xSeEJnQUFBQklURFR4Q0VEWVlESUs0M0hVR01TaUNkalJtSGdNQUJpaFZFRzNLaDE3ek11dGM0QUFJdEV3SkI0QkFVMVBSVUZWdGFtT0w3MTY0RmVDUUx5WTFpZllPRzdEYnFCS1JOdFJLbW1hdE4xV3RWQS9rUXByTXNZSTIrSFFxV2dTUWFyeHBxN3RHTUJ0Vk5pQVkyZVEyeTNyeFRaWG1BQVpFSUJHd0JzWEdnK2Z0R0NvR2w3bkRNZlJIWHd1M1ZHeTBNZFRBbml1YzRiajVBNCtpKzRvV2VqamlRRHorUWtBY0VOaUZRalR3WHN4R0laTkRYREVja2dXUVNna0FBQ0FYZFNpQUFBQVlIY1FCeFJMVGhna0ZIRlNyT0tDTUF4RUpENklPQktBMGFnbU9qTWhBR2xxWnRBQWlzUWxRZ3dBQUFDSUJBa1NqUTFBSVFNQVlTUkJRdHNXTzIycnBwc3FCUlVRVkVjSmw0TWdBTDZtc215YWFuVlRSUUVSR0FEa2RBSUFraFVpbGJZcXlXcENkQUpBcXdYYkN3QVdsZ0d4S3FCNkt5U3A2cm5VMUZLUVJrNEJ5YzF2MTBmQWdRa2hTTXhwaEU2cU9rcENpM2RsUjRqWkFDNGd6WkRLdlRJejBvZkU2N2JTUlFJVWJRZ0VVSW1tRzM3V3BnOHV0NnpKQUg1SERhYlZEZXc4MU9GVWpvb0NkOU5nV3QzQXprTWRUdVdvS0hBZTdjUmlldkJBQUdSWUJVSWQxZ0FYczJLV3kxYmxBc1JtTTAwVFFFM1RRUUVRSEV3RkFBQlFVKzBtQUFBQWl0anNJZ0FBQU9KZ041Rkk0Q0RSV0dLakljSnhEaVBFeE1hRWdXVkhGWVZsb0VxbkxhbmtNdDRPcEpORW9FQkZkRnB0RXNwUmFFMmthZE5RYlkrMHFvN0hxdmtNUlVCVG5hcEtRV2tWZ0RCUVBLRitlRVFNMkNZUitXaXhxcjF1RWRkTFAwR0hISFdoWHdJb0VWQ2c4MUlJOGFYYmZUVDlFaUtBZnFOT281a0lJQ0NqcnBKNnF0ZGMzU0k2b1EweUFNN1FDSHRuY0FIc3J0L2lhZk4rZmQ3OXlTSUJBTDRuNWNmUkIweGNCQzBKZXp4TzdFbjVjZlFCRXhkQlM4SWVqeFBuUTVaMUFWRUZiYmloaFZXZ2w5TW1yeXpMWmJHRGk3RXFoQnByVUFGVUJRRHNGa2RFQUFBQTFORnFpZ0NBQUFDbU90b3RvR2hjZ3RnZ1VOU3k1VVFpb1NKaEdBa0lKYUlHQUNBK0pxSjRBSXhsYktMRUNUQ1N2a05TM2JhYVNoSFFncTR4ZDBBd0JrTFNKazFYcDNwVUsyVzVIY3FHdUlRREN2elJJVUFBY0FUeVFyNEpkd0R5emkyYWNNWW9sbzR0ZFFRakFub0RBQmdLalZscDZXb3FTcEpxb3JRZEpLaWJnVUExS1NLd1FTQm1Wa1pNQmI4N2RNNUZoL2xvQVFGdDBLenQ4czliT0dsSjE3YnpRcGFDUWdBQTNzYk1sTzRZcUVXeGNmUWk2dFRXREV0M0ROU2kyRGg2RVhVNnZ3QUE3TUlOUFV5blRTc3J4MXhvS010VkVjb3FRQUNvR0ZiVUJBQUFGS3NLQ2lERktJNW9nc0FCUVRRdUdrTzhpWXNxbEIwZ3BCRU1lbFVDd3NSU0FnQkFiQkN2d0FBQW9KZ0VzVW9jaFEzZ0lIQmNGQ1BjT2JVejNhWkhGUWlpZXo3eFJwMnh3UlcxYWFYYnM2bWVxVlNPczNvQjJLckc5Y2gwWitFY0FOSTZyUnNhUWFBTUxlTFFITmNyblU2dzNqbHQ3SkEvYUhPRWltNmxLb0pTTGRWcDIwYWxxRU1hVzB3Z0k0UU5BTzE3QkRTMzRqM2FKU1lmamN0UXg3QnBnSnZqN2ZCWEdQYlVyODhabWdQWUFCNVk1Yy9GYTJBOXJtSkhvWDZORWxnSnJQTEg0Z1crcm5FVk93cjFhNVRBeXNXQytFcjExaFpBRm9DTUdvQUhCaUJZQlNOcmswazFJSWV4R2xDV0l4VkN4TEJhcklob2tzWkdFakFpVmxVQVVRUUFyQ0FDQUFDQUl5QUFBQUJpc1dBREFBQVFjTERhV05IMDZGUTZzZHBXT2lVQVNwTHFORzNQSU84TlZJK21aME5CQ2lJcmZWdTNnWFNxbXJhSGFsS0toSzQvd29MTUs2bWdrcDZxaFFaUStDb2JpcGFTRWs5TVZDSG90SktxcVdpTEZZNmFhVmxCUVdnREFtcnBIMEpTVWF1ZzRGbGdHaUVHWkN3QUp2cGxGeUQ2VFVmNHBHK2NxL0lCQmh6ckJ2TnhWaEVBQzJBRG5tZTExOFAzd0g3cGJ5ZHpjVjJLSnM5cXI2ZnZnZjNTMzA3bTRqcEZ6aDhBQUZCUEJtQU8ra3luVGFPbW9VTlprUXFKSUpRQUVnQXhZQlVBQUFEVUJxb0FnVXdRaVVzUVRSQmF4TVhZUkFnY0VsZ1dlbUVwVEpDQTFKc29FZ0FVSmRHSUFRQUFVR3hNa0NDaEFCdEFXSWs3QkZEb3ZVVFRkalVOU0FWb3YxSnNUTXZBakhOSUNFZ09nd2lBYkhncHZTR0ZTcUluUFlKaTlxRVd4QVpzV0F3WXlYYTVZNkN4N2JjUjZJRW1WYUNpc1lRMktyVGo5ck1OQmd6aXVHZmVTQWY1ZENlejJtS0FER1RYb3Z0eHBIbUJlaEdxU0FBY0lMdDYzMGE2ekp4TnlBRCtSeVgyeFJOc081Z0dZUys4THdMeFZ5WDJ4Uk5zdTVnR1lTKzhMd0t4ZndFQW1JQVBRQTBBU0t0QVg3TnBaYmsybFhQRUs0SXdBcWdDZ0lKZzJFd1JBQUFBRUxFQUFBQ28xUW9tQUFDQVlWZ3RkbEEwTnRFdzFvRWpRbkZSS2QzbzJlbW1DUkdXT3ExUkFxQWFMSTBTREpWQ3A5VktLa0JhUWF5aTZZS1VnbkQ5U1czOVdZTnJkRkpOcTVGU0xHd2lnYmg3bnBEenpuTEdoUUNBMGRjajQ2bzBJTmhMc1dKSTI5VldLaEJVSjRmUmxoUjlNbVE0a1YxblBXSWl0UVNOY0xSdHFQT0dBd0RpWEF5OWg2b0tGWklsZWdISUFIMmNGYVA2TVVFVXpoNFh6VXk3Si9oejZZOVJPUzRSaUxob1p0bzl3WjlIZjR6S2NZbEFuRjhBQUdiaGdRUm9zUXFrYWVVVksyWjFjT1dxRU1vRWtBQ3hXeHd3QUFBQVVEVkVBQUFBRUxXYllnTUFBRVJFSEt4Q1FHeE1RaUt4aW9SV0dJMEpnMUR4SkloR0E1c0E5Rkt2RVZJQ1lMVEFBVElJaDNHeFVXUlRWZ0wwYkxvZFNCTDQvTzRMQUF0MDkwSXEzV3BjTDdxVml0eUhremkwdTRSZnBCQUFJT1lxcjJPQURSbGdyamN4R3RvbWRxdkZOWk1yK2htQTVqQWJsQTZrU2tzaUxlbHRDbFVVT2toanNnczJaQVdDU1V2MFpEMVYrdDNid3RkQW1SUVFCQmVsd04venZHcjdqSjNydzY2UUFWQ2U5c3pYMVIzTXZQVERpVnhVdVROcDBIemQzY0hNU3orY3lFV1ZPM04rQWdCOEFHb1NBQm1tazhkcFFJNnJOamxxY2xVSVpRSklBQ0NvcUlJQ0FLQ0dnMkdhQWhLeFNwQXdWQlJiWVlLRU1RRlJoUTROeU9nVmN6T2RLZ0JocHJNUUFOR0VzWUVsQUFBQUlFd2tvaUNnWVFBSk81cEFBT3F4VW9MWU1jUVJJRUFZd0dBUmp3Tkx1TktHYURHVUlrWVM4YUVFRm5TTmFXNkxpcFJ1SktvQk1OUFJpbVFBUm1DYkVQQXYwWlZxMGlMUVNJZ21lczlmRmNCc2RtZ3VxY2ExQmlCVHpFTjArYUtKWUc4UURhQ1VDTHFSOEFrREFucEVQcGlrRGczQ05nQ0UyKzNKd1h1ZEJ5OHpBcUVoQUQ0blZkYkZiWEMveW5LYkhSZWpLNUhObkZSWkY3ZkIvU3JMYlhaY2pLNUVOdnNQQUFDVXRRRXdCOEVxc05aZzBLU2dHWkJqVmpsWExpU0NVRTJBQUZCUnRhSUFBQUFnTmdzMkJRQUFNR3lJQTRDZzJNVTBUQVZCUVZ5ZytMallJQkZpd3ZoSTJxYmFORTNQcUdvMUdERXpFVklDUXF1WEFnQ2lUbHdBSURBaVBIRUJMMFdUbmdHaXhZSlM4YnNBMVlQUk9sMXBxcW1xTklxOElZZ1FRSzUxbTlLaFNoVlZpUUNPMWFyRWJuTTFGSENEVFFjcVgxZ1VHOUZiKzNFUXdJc0dGQUVjb0VZbldGTWFPNnJ0Qm5iZmVJQURITHJ3RnBFL0lUNmlpVGFYb0pBQnN1dkcyT0VPOWtlQURRQis1c3ozeFFxK3JyWk9FK2VQSkdmTmZGL3M0T3NxNnpRRDU0OGsreWNBd0JVTEFOUkdZTnBzOGhyTXVVM0Z5ckVxaERJQkFBRGdZQUFBQUlERllBMkFZeXE0VW1LSlN4QWJqUXNDbmV0cDByVHBORzNUSmhpRnBhSklBSXlXR2drUWwyaGNOQlFBQUFDZ1NHS2lrVUFCcmt0QjArblpTU2xSaUFxSXRtY1NwT0QzbGlkS0FYQURONjAwT2dvcE9Qd2JoQUNEVVppcW0vbGwrbXNEQk5FWTdVdGUwcWVVQW9HdDd6OUpwVnZkaWdJcnJUYVlOdVNNZ1FDK2tpOFA3eER2cThWNFZrd2RHQVZVZ1FDUVkrSk85S0RSZXFpNFFZQUdNUlNRcjYzSGRsZHRoT3p5U3pTNzRIQUFQcVljSEZjMzBQdmtNZTNLMFVVQ3hwU0Q0K29HK2l5UGFXZU9MaUlOK3c4QUFLZ05nTE1LWnEwRUZzTWFMTWVzVUJVMU9TUldWQUVrQUJoalVRUUFBQURERkl2TkJxcUlHR0lhbUFnUUFpTUtpWTNFUm1KRGgrbTBQWHFtUjdmVGRFU2dON1BRbWlBQjFhQlRBUURGSmhJUkFBQUFDaE1UalJpQUxQMmxBaWpYTzRtQWdwQ3lXbzVRa3dPSVI5czBTWmRLcTJRamhsQkFJaXVVclhxMkh6SGFBRmpmUzZNVUVYekFPSEIvaHVPN3RVZHNxUzhSbWVJT1Y2Y1pNZ1JKdHlLZzFISFEyNTFDZ0NoRmgyNkFJTHFsNklZMVJYU0VRaitBZ3o1ekJoakd6N0VUdmxwM2lNa2xBWUFBWkFCUFoyZFRBQURBWGdFQUFBQUFBSW5EQXN3REFBQUFaMUdrWHl6bDZOL2kyK3ZpNE9mdTNlRGs1dXJjNitqZzVPamg2dXpuNmVybzcrRHo3ZVRrNXU3bjQremo0T2J4N0g1MnpKYlpDcUtucHRpWm80c0k2OWt4bTJZcjhKNmFZbWVPTGlMTSt5TnI2aFlCa0ppQUcvcFlCYk5xRTdQTWlybFdqamhHS2xMcFQ3b0lvTVlhQWNSbU54M3NBQUFBb0lJcUFBQUFnb09DNHBnRXNYRXhnbGlDcU9qUm8wZTN0TzA2cVhUYUZnQ0FtTGhFc0FFcWlFN2JNMUJKWjB4dGVsUmFSVkZKT2ZmMHlKdlZCQUxhZjJqM2ZhRUZ3UWRJQU1GRmJCTUdCRUlDMUJRNDUrSTNXcU1HU3lBZ05LMUZ6UFhxeE1TclladW8wRkV3QkVEWnFtM1FiYXBLeWVHM1BYbDJBRFRNQjNBMEVQaUZScDlyWE5QOElZRk1Jd0RiQ04vbWgwTnpYUWFwVXhUWFZnQ2UxclRiNmo1UUUwUExITG9RU2xyVGJxdjdRRTBNTFhQb1Fpam5TMUVuRTVCQVJtMENYR0VBUUcwa1ZvSEk1ckN5Y3JLcEFjVUtxWWhneFFDb1Zhc0FSa1FWQUFBQVVVZFVBQUFBRkt3UkFBQkE3STVxT2lBWkp4SW1IaUVJUmVCSUVJRjQ0Z2dpS0lnQ2hGU2tLdW1RZ0xxQ2dHcTdlcVJDRUlpMDBhYUw2NUNGbHJPMm9xbDBLdFdwVW5WNkQ4SEdkVnJORUtDbkJDU2JxTU10eGNZcFRhRVEwa0dTcE5wdUtRSDlwU3NjOUI0UE5LQUtqV3dpNjBVN0poWFFzMUFhMnpzTDdRQVlCQ0RrVHc4dXg1Y1A2WlBpTmtQSVpKVXZ3RzJUeEZob0xnemJCN2tMQ0k0TjNqY0Z4K0Y3U0Z4TWs3QmZFSkhwbTRMajhEMGtMcVpKMkMrSXlPdy9BQUJRclJmQW1TQ1lORzFhaDV4a1JVMFJGcWtRaWdRQW9CYXhDZ0FBQUlCaE5SMnRBZ1JCd3BBd2tsQW1qTzlSaGFxS3BrMDE2SFNLdWJrRXdLQ29BQUF4OFlsakFBQUF4UVlKWWcwQ2NPREVvN0ZJc05jTzFhT3BOZ1VvZ3RiVWlyb1FhQjJuUjZlVjZxa1RRVFk1SzZnSzlDaWkyKzBpRXJFc0FHYVlLblB4MFhBQWxFaFVxYmFEZ2tOWkFYMGxSR3J2M1dVQjhwNHZvS0pOcHdVdE1YbXU3QjROUUFBRlFtcFZOWU5jc1l3UHhDREFFSVNOb2ZVQ1lRTzdLQVFCSEw1SEpiY1hyMEhuS3N2VHpFSzlXRWFTdlNtM3ZYb05Pa2ZwbjJZVzZzVXlrcTRYdStBcnpGUVhvQUNpbWdYQUF3TXdyQUtqT1NuTHVUQnNDalZGV0FRcEFsSERRUkdzZ21FenNXWU1LSUJZVVFYVVdsRUZBQUJBUlZBQkFBREFxbW94QUFBQVVRZXgyYVJwT3oyYXBxMnFxS1lESEZEMFROTldDajNzQUJSQVBDRUF4Z0phelJEZmF3NzZkOWN0ZjlIZEJGemRZVDVsNXU5dC9ST3FpQUZjcEJLZVkzWkxCeEQ1dTZ1WFdscVpOQ0JOdjRvdURMa1Y0Z3cwSUtFaktVaEdQR0xhM3dzSXpXUWdCamVCK3hMa01nTm1Zd0RETjdscEJ0K1FOTUZnSEFBK2hnekw0Z0pWelRxbHlQR0VvR25zbUNtTEMxUTE2NVFpeHhPQzJHOFI5ZFJLa0doWGdRMityVmh1QU1tVlZWV3NOWW9CRUdPTUFRQUF0YXZWVVFrVElZd0RpRWdSNGp1MW9KTnFxMm1xU1FHT2k0L0V5aGdBb0dmUFRnRUFnTUs0YUNRcUFMVnd2MUF0ODIrQklCcEhCQXdBaGticFJCVTZuQUYybTdSRnA5SnAyOEpoL3h6cHZzTENaN2lHdHVFVHhhVi81b0Jsd1oyRHpxcjZVMmlBMGkyVjZoQTJIeXZBTUcrWjVXWnN2dU1nT1JqRFptOFFnSWFtejI0NWdEYXAzUHJCWkRFTkpOUElrRkhueXZPdzdRdjFXd05YekNFb1VnSit0clQ2NmdKdlU3bUdFbm5nTEJHWXM2WFZkeGQ0VGVVYVN1U0JzMFJnemg4QUFJaEtBRHdRQU11MDJjUTFvR1JWVnJsQ1dGRWtBQUFRWTR3QkFBQkFUYnRWQVFBQXdDcU9xQ3FNRFdLQ2hMRUtGQldLSkFoQWtZaERDRUtNMUdpa1hrb0FxVGNWS2dBQVJHSVRLazRCSEZCdHR6cVJsRHRRQVpYcVZGT2dFcXpFbThzanREaUFTSlJBcDYwMDBzSmJEeGk3aVZaYVZUcUpnaVFVQWROY08zcGpmUUF5RktTVzBsYVZwdEpOMndaVWRCNjAxbkk4YklBQU5BTFZ5Z2Z4eVRWTFhKR0dBQTRVUUNGQVJFdDFFeUovVFE0QVpMaHBTcllSdDRMbENhYkRTQlVMazUxdVFnZ0FIdGUwMXRNN21IbFptcHV3RjlvTFdlS2ExbnA2QnpNZlMzTVQ5a0o3SWN2NUJRREF3cGxPbTA0eDUyU0ZJY1NLNUtxaVNBQW9ZRHFZcGtVQlFBcWlVU2NlS0dvcmNHd2tBSUtFUVJncTZxaEFoMFNWQUZKbmFTb0J3SW5HeHdrQUFBQ2lzYkdKMmdBQW9KaTQrR2dNZ0VPQVE1SFFVV0ZNaDRpMlo0OG1DZ0FvcWNNZGhSWnJQc1lnRW1JRDlMV3I4T3R3cUcrSkFqUUROQTQ3T2l0LytoUmdBMUNrT3BWVUpJMGVXa0lrY1oyMWhnRWFCTmhyVzJBNzNYeVduVUZuZ0JsMmxzQm5MZ0taK2VDQVRUTUFEc0tPTkZwZU14ZlUxb0wyUm8zaXpzRnBCcjcydE9ldEY5aDJGYzFKeVlWNkloRnJUbnZlZW9GdFI5R2N4SVY2SWhIN0R3QUFaRzBDekVHd0NtWk1tOWFBSEhNaFZxU3FFQ29KQUVDeHhsZ0FBQUFBSytwb0tBQUFHRmhzamhaQVlTSmhFTVNHTVRJSjFVamJzOXZvMFRPMFRUQVRScjJVQUdnc2pBSUFLMkZNb2pZQXNNR0dRSEdPdFVIdGMwaVBibzhBb3JvbFgwN0g1dXpBS1UxSDlHaWJidUFkUG9SdGJTWkVsVzRGVlgxb1VzQUxsOUlManRsbkE2aWs2czdQZld4Z2RrdkxzZ2xSREZuZzIvTzBJRVE0K3JNM3dBWVUwQ2JIaWRGb1VyYlFETkFFd2xhQUFETTc5Nm1yU2tMTDltNmdIdWZrOTYwUCtEeDB3K3lFZXJHOGtrQ0plM0w3eFFkOFBycGhka0s5V0Y1Sm9PeGZBQUMyRFdjVlRGK2R0QVk0eDFWSUlWVVZCWUFBd0diQmFnVUFBQURBNm1nemJHQWlpY2FCTGN0QmJJOXFPcTIwU1VqVFloQVc1Z29BaW1vdUpRQVFtekFSQ3dBQWdDQ1NNTjRtQUpJU2VsYTNSeHMyQnBPNG9ySEdHQlFLWnQxeUtFRm9zWVNtS04yZTNSU0pPbEUzOU9WSlcybWIwaEVLYmlrQVEwdllPRnNRaXc1QUFLUWVSNVdtVk9rRTBWYm56cmNmbkZIQkhKcHAxZDJPbzNadjNacmFvTjJnZ0c4YWJwaS9vZHRBWUFNNGlJSmp6eldkSE5HUUpITHQxMDBHYlFvR0hvYk1sTk1CNnF6V2JiTlRPblVVQ0VObXl1a0FkVmJydHRrcG5Ub0s3RjhBQUNaZ0RxUnBuZVExSUxmSlpia0txYUlJQUNpSWcwMVJBQUFBQUl2TllnZ29EQk1FaEFHRW1EQkJqMjZQcE5NUW8vUXNER2kwcWlJQTlBb0NBSlF3b1FNREFBQ2dtQ0ErTVRGc1RCcFVLajJsaVdMNjBnSW5JQXlpQUFqUkZxVkQvaXZFQUlRS1ZVMVRsVzZxNllob29BOXc5WFFFVWQwZ3RRdHJETG56RVRtYjBzRUI2eTYweVpTS3R0SlRwQTJubFJRajBJQnFna0lBM1lnY1RRZlNlYndGOGVmQ0JKQWJLQTBCeU9FT2M4NFJrMk80RElHdUVkUjMzZWpLdXBNZXd0aHB2cjJlbHdJbU9CZU5BYjRHVmZhTDE2QjV1YWFUdWU2ZkNZZzFwN0pmdkFiTnd6V2R6SFgvVEVEc2o4aDZpZ1NVTUMwNEt3TkFUWlpNTnExY2pxdXlJbFVWSzJLTUFDaGlWVUZVRGJzaEFBQUFnSWcxZ3NxT2Q2Z1l3a2ljaU1SSU5XMTZkS3JiUm5VREFISUNEQUFBQUVHaWlTZ0FDQmd3S0lZNERPb3J0b0JTM1NZRkVHWTc1SmU2VEFyc2FJbG9xdHFtMjhIVk5yN3Q2UG02cHB2ZlB4cGtJbjBCQ0tVQUdFRDFqMFNKME9nQkpXcjBCbmZoQUR5bkRVQ2REV2pCSDNTTFFPWUdERUJxYUZvaXNTQ1JUSUFNQVJCMHM2dkh1OHY2bDRheFRqMkVmVXB1WWdNR1hoY2x6N3NJRHZTSmJjZmhZY2hES0hWUzhyeUw0RUJmYkRzT0QyTWVRamwvQUFDUVVWTUMzSkJZQlpOcUUzTldqcmxpa2FwQ0tBSUFBTVpZRVFBQUFFelRtd0FBQUFCV3hBWVlpRVhSK0poNEVUWEVSb000aDQ1YVVvelFxVHF0S2dXQVRtY3FBQUJLV0RrMkVZa0FKVXExNmRsSlNYeTNrR282YVFXRmtuSm5xL1NDQStDTTF1THNlclcwczV2OElhS3Y2UG0vREdMYkcyd0NIUWVJQmhFQm9aSGFZeEdKZVkxcjliSHJzdVFZR1hDQlJOaXBGYnVPTHZsUmttWWNIOFBoemc3Z0o5cWpFL1RZbHlKZWdMNXVnSXdBMllsaENHZklKbEpGZ0FhZWRyVFhyUjh3cStpM0k0Vi9ZU3FLZ3JTanZXNzlnRmxCdngwbC9BdFRVVXhBK3hjQWdENTRJQUI2ckFJdDA4cDV3R29WWWtWeVZWRUVBQUMxcVlQVktnb0FBT0NJQXdBQUFJaFl4VkFBQUFCUnRScUlhQ1JRWEd3MHhtRklUTFRwTVp0TzB6WlZVajIwNktRMFZ3V0F3RUlWMFBvQVJxSGpJeUJJMWZYV3RGMENCS2JINHNBQUtpYlUzNVpYb2xvQ25jV0x4VlVFbXFxMm8yQ3FBV2lqa2twWDJnS1Vvc0FJbVdkdW9hbzZJVWhCZmZhaktBQW84SDNJU05kREUxMnpOQVlBSWNOZDA5eHZoYzhURUZBeUljTUdibkJnMXdzdTR4eGoyTHI3K2R3QWRnUyt4aVRuaXhkNExZWVdoVDFtQ3F3eHllbmlCYVltaGtiWVk2YkEvZ01BQUhVRndBMkw2WFF5WkhKaE9hNUNySkNxaWdxQUFMQ2lBQUFBQUZqdGhnQWdrWmdnRWpXQkkwYkQ2RUVWS3BWdWkwNk9US09WQWhDWTZ3QUFjQ1ErYWd3QUFGSWttdEFoNEFCUUVFWVNPaVdnRTVVTnhBV0JESUFNMEI4YlNCaUFDQUFDb09SaEFwVDNZVHk0QUZlRWpFSlNhZnFWV3BFVWNSRUdFSUM0bllVbUVBb0NWUWhRUUVyUFZEWGFKbWlUbkxiYzdNSHpCdmMxNTZnTFNvcjlSSkw0N1dlQTRBRGdMRnp1SkZDN04yd2dBNktBdUxqUXpXL0JpOVlPTEpqWXM2V3R0d1dvQVo2MlZMWlg5OEZ0Q3N0MmEwMmRDMmNpbGJTbHNyMjZEMjRyTE50dE5IVXVuSWxVYm92Z0Z3Q0FIWmlEWlJWTXFrMHJLOGRjbTZxcUNpcGlSVEVjRlRWTkZBRUFRQTI3bzEwQUFBQUF4Q3AyQVFBQXdLb09pdUlpWVJBU2pVUkRBMEtqeDFLUkFCaFZNd2tBSkl4SkRBQUVRQks2amFhSml0TVhIenB0VHdVaTZQNXFWN0V3bTUyUXRsUWFhVHN0eEV0ckNaVFNhb2YzQk9jTVFQUHlGV2duYmdQSEJzTGxGRW1wWXdUNzNUczdqU1lLUUdZTFVaVlV1bWtLSklaRnp2YlRIeHkwYkFJY0crUXpXVXFDL1VPMENBUndxaGlUY1lIUVVYbGNVcTF4U0xTSDlPTG9vUW1BRFI1MkRLZXRPNGhWOU5NSXc4VXJJd0VLTzRiVHhSM0VEUHBwR0M1ZUdjUCtpS3hUQXdpQkRaZ0lnSnJBS2hEcWxqZmxtQ3VyQ3FsaWpWRUFVSXNpZ0lIVlpnTUFBQUN3YWxVQUFBQXdzQWlCZzRoSlRCREVPYlNDK0ZUUGFtdFJxYmFhZEFJQWhERUpBd0NBb2dwQ0owaWVpeWFLRWdaRW9nQmdBQlU5RUhGTDFBREgxNGVpT1V4STF5RWlLa3A2dERoQ3hNaGtBK2NLcFd1ZkFQbzRBeFVROXlNdHYvSnBBWWxMUThsVkFjZ0F5cDVSVkFBZkpxQmZDNUNWUmdaeWxxZzBuVlUyQWRnSWtEZEZvTE1ybmJIczcxM2IzYjFsbGR3VXN3WGV4aVRXclErWXRoaDJtS0ZldUY5SXBZMUo3RnNmTUsweDdMQkR2WEMva016K0J3QUFBSmdEWVJWczN5UkxjRlp4VlZaVlZSUUZBSUFpQVFBQUJDeWlBZ0FBbURiREFVU2lJWUVET3d3Z05yNW1TeHJwU2JJQ0J0TmNCbGdEb0ZWMUNFQUtZUUVBQUFDS1NlQVFBQ0FEdG9rRFFndlhCVVBBcXhjTFFFaXFtblFNRXdFQUFGaGdmZEU1ZnpCUmpDOENVUzlLZmw5czlPVkpwZ2x2V3V3WjRxSmtBS2hZcllsS2RiVWhzWjk1NlppWXJRRElBZW5rOXRXall2R0VHeFNpUHhoY3BGTnRlclVCTURtc0VYVmRPYTlSbUFITzJGblJ0SDZCMCtaR1A4SUUxekNEM2V3NmRSQUFIblpVMTZzUG1PNnMyNjdEOFVYZ0lleW9ybGNmTU4xWnQxMkg0NHZBdy9rSWRlb0JSRUEvNGNZTUpnaGlUSnMyUTh3eFYxWlZWYkZxTFFDb1ZhT0FPdGhRRXdBQVFIREVOQVFBQUFBY3hTSWlnWUl3SmtFOGNmRnhnUUlyTHNRb1BraUxBU3ZXQUFCRUltRUNoSVhBeE1zQS9sRi8xaWJwV2RVaWFKRjREUnVoV1dBVzJxcXFodEp0UXhsM1J5c2tBSUFkQmlqbTVUbVdGUUI0dTFGV29oSFdobGFrMjhHN205ZDVBL0YrMmFraWgwWURBdWlRM0FNUFFpeVBoRnVpYjBvRHdRSEJCZktZVmkrR0VBc04yNENJdXltQ2Z3YjlLeUw3V1duTkZKTXZwdXNac054MkFSNTJWT2F0RDVqcHlsWHNQSDJFa0RxRUhaVjU2d05taG5JVk93OGZJYVJ5UStCRDF0VEpBTUMyNFlFRnlEQ3RUV3RBU1N3VUVLbXFJbXBhVGF2RkJLeW1veU9DVVdNQkJBRkFMWTdZQVFBQUFBZUxvZ0FBQUloVnJVQ2NjUmlKUmp3QUNrTURBSUFUaVU4ME1IQ1VoS2FsT2lyeFZ5eFUwbFVSb1JBb1o2N1JZREtkTlcxVDFXalRwVkxHekNDL0lIMEpVdW1VUXYwQkVOcndGNTFNQWlCQlVYUXJaT0tWQytnRk5BM1hVd2ZBc1JVM0lTUVNwWk1xbE1WUG8wSElScUJSdmFXeExIRGpnSnNTQUlhbWl3dUJ2Y00rWjllcDU4TGh4UGpkSVF3RG5vYmt0bmN2c01kWm1sMUhxSjloQU5LUTNQYnVCZllZUzdQckNQVXpERERzcTNaZ1FHUzlKY0FEQTdDc2dtMnJySnhaamxtaHBxcXFJZzZtWVJjQXNaZ0dBQ3FJQUFBQWdHR2dBZ0FBZ0dsVkN3QUFBS2JOcG9wTUpOYlJNQ0FlWW1QVjBYWmExVlNQTkxvQm1FQmFqUjZJb2RQUTE2a0pMVnh3NWNUdGx5SG52Tjkvc09GdnFuU1RET1A4N2tDZ1ZiWUV3RUFBd0lzUjNXM3lQbVlhUllEdk53NTBGQ3BNVE1nOXQrTFRwOVE1QzFVYTBtMUtCVEg3bmxGbXBXOXZOdG14SVFDRUhUWGh6SjJwQW9FTmFnaUFtanYvMERoMDd1TUxXWHJ3T20zbnJHQUFmblpVajd2bndITDY0NDQ3MUxNdkpBOW5SL1c0ZXc0c3B6L3VlRUk5KzBMeXNCLzl3R0FTSGxpQVNLdEFUM1B3R2l6SFhGbFZWVkViZ2dDSTNXNGdJQTUycTgwRUFBQkFWUXhEQVFBQVVOUG1vQUFBZ0JxT2FqTlZPRTV4WWJ4eGdKU29kSFZTM2E2SUJ1QTBKYlRkdGxzaEEyOEJrdWdwRUlxa2lRQmRWQURjaEZaU1RiVmExVzFMNmtUVURBSWhBUUVnOEZtalR3RHBjZzZSNHdPRUJsQUgrT1RlNkRnUkltbjBGbnVMZ0lHY1lGRVBkaWhuSW4rbndFVGFzVHlMb2ZuUThyeHh0T3N5Y0FCTWFQVmdja2JjcHFkdS9mVzFCYW8yUDhWRGRuQjVzS200SFI2QUFoNTI1SmFMNTBDWnVRNnpIbTltbEVBOG5TV0ovZUkxVUdXdnc2d3o1TTJNRW9nNVg5VFdCRUNBcUNrQzRJYkFLcEJxMDhyS01WZFdWVld4MWhnTUFJQUN4b3BZQlFBQUFLdHBVUUFBQU1Bd0RJc2phcHhTRUIwYUU0dGlwVEF1UVVTQmlPQWdqS0lvQUFBbW9SS1ZVWWdoUktkVEtWdzNSeldWSGlrQUZLMVRjUlFFMDNKcEZJdnFwaWxrZ1FId1N5TGYzeGRJQmtxZG83RlZjVFRIaGsxR2crQzd0OU5IMUpJbVp3MW5OQUJrTURnK1NpdkNRa1NqVnlSVkJmZ0NaS0FGbkpOU3hHeVJ3Z1owaHd4bWV4eHdiSE9ic0Y3di9sbGd4K3licklTbUFENkc1TGQzOTBITnVLYVp4K1ppUGM2TUlmbnQzWDF3VTY1cDVybTVjSS96Y1A0QUFDQnJsQUJ6TUV6cnBpQWNjc3lWVlZVVldRQUFFR1BVQUFBQUFHQWFZaFVRZ2VKRkpBd1ROVmJvK0pnd0drUkNBaHNNcWxhYm9kQUF5RVJxSkFBNG1tZ1VBQUFBSUV3a1lVdzhnSTJFcG9ldVNneTMzc2JFWVFFQ1FLSDBUQ0dpSU1BRFRPWkFnTzJnYlpBNG02T1VDb3FrazRUcUNFUVFJSkJjRFhlMkVXdjdHVWJwZ0MrdXdNMlB1ZjRNaDI3UU5FT2dIK0NaQThLcktZbUlpbHVFbE9sQW05QjNHRUtEQUYwVEJwVTJRME00YmpBT3M2WHRJV2pZdTkzYWsxQy9FM0RVSTdubEFINTJKSzlYTjdETHROY3h1bWZZSTFhd1Bad2RpZXZkYlZCWDdYV01ib1k5WW9FOTdBOVpyWk5BU0xRSDVtQllCVUp0MnVncXExeFZWYXhSTVFZQWd3S0lnMmszRVFBQUFGQ3IyV3dBQUFBb2hpbDJrVWhBR0UwUWhvNEp3eWh0dDlNMm5hNm1hUnZWQkFBVVRhQVFBSmlwRktKbmoxU1JlVHRVTjlXVmd0RGQxcnlpRnRBTy9UWWxSVnc2RFFWTnBDZFdRRVdxR3dpdlNBZ0RHZ0JBVHFZN2s5L1ppZ0NFYlUxMk50UlBNc0MwaUJaSGdVeUdsVWJsWTgrbmwxYlRCa3pmVlRBWko1QmJhN0JaOUdZMmV3akhqTGdxYjV2V0NHMUlKQlVqUkRUTjAxQ29hNDNkY2l1clJqTUNIbllrcDVzZjBGUFI3TGk5bWFBMGhCM0o2ZW9IOUhJME14NXZMaWd6ZmdFQTJENDhrQURCS3BDbTNUQllqcHRJcktvcXlnQUFvRm9yTlZVQUFBQk13eVlBQUFDSXFzV2lBQUFBaHRWMFZKcWtpWTZ1ZEpvMFBkdnFtWjVwS2RWMG1rSnZ4RXdWQUVKcmhnQzJaVXdVT1U0R21IV24zK2xtSVVnQkNRREFqa1AzeVE2TUFTSXlFSElFaUlnb1lLeVNGZG95cDVUYTVpb2N5TDMwUWg3ZGhBY0NBUUplWkc5WkZTaUNDeUFDYVJzUTFJclN6dlhjelh2Z2VrLzlOSHYza0RNQlpIQURJZWJhb2RNZ1pFVzgxZ21tR3h4aWMvNGgyQ05aNjlnOXk5b1BNd2Fxb29zZmZuWkV4OU1UWkJmdEd1NDZRbjFQaXdsME9EdWk0K2tKc3F0eURYY2RvYjRuWWdKbGY2UzZsUUFFN01DWklKZ3hIVEpqdVN5WFZWVVZvMm90QUdBTmdJb2R3eFFBQUFCQXhEU3Rwb2hvNHJJQ1NWRXgzSERybnVuUk5oRVZBUURFMElRMkFBQUFNV0Y4SU1BQUlrd29RSXcwb2RLejI2MkFDaFRvQk1vRWVFWFloZllmYUNvb1pNRUEyQUNtV3Z1cUg3eGt5SzVhQ0puM2hiUk5BLzU0bnc3bkNGSHBTR01qdkFlQzRDOUpMeTRHNVBaSjQrdHNhSGVMYkR5MnllZWdLM2tISXk1YjJ6cXdObElrZ3dRSVNndmVNRU9rRzFTSG9kOUZ3OHQ3ZldqejlZMnZ6V1dESEJSK2RpUXZOeC9RUzQxcmV0WTc3TVZ6SmVwTllVZit2SG1DWHFaZDA3UGVMcDRyU1M4UjdLOVVid0ZJQVVJTmdEbm9NMlZ1Y2lhSHNuTGxxcXFLRVl3RkFLd0FZQzNXS0FBQUFLaGF3SVNrQjFxZFN0VUlZcWtrWXR3MkRUMDFYZFZVVlFDQXdJa1JBQUFBRUNaSU5Db0FGZUY4RFdJR0xRSUFRQ1hYMHdnUUd1MW41TUNFQXpoREhGZWNBUWdrNlNJWUFLRWdDTFh3czhxNUF2UXNzNGFzVmozOUM3UUlBZERvOGMyY1dnalJZbXdrT0ZPRFFYR09RTWRKUjdlclZ5NVMrWVBOZTB1VXhpMFpjc2NGclVzd0dkVHg2YjdiU25EQzhNeTVwQUNydzlTY2laaDlSZ0RiTlFPZWRpUzNkKzhncDlNZlQ4OVFUMlZGdXFRZHllM0RPOGlwOU1mVENmVlVWcVE3bkk5VU54SlF3Z1Rjc0pnZzJGUTNCWldVWTY0c1YxVkZzQWdBS21vQXNLckZVUlVBQUVBUlZRVUFBQUJzcG9Dd0l6R09EOElZRVVZSEhSTUppY2JaUWdvQkFJQm9qQksxb1pKbzA2TmJxUDF1SERoTUJBRUlBUUhkdHBSQWVBaExRSVNtYU5KVXQ5dWtwSitET3pCcmFVVjZxVVRFYUFRZVN2bWk1eGxoTDdIWU5waUlFelkrRWJEdmJFRDdIaG5BQVFmaEc2RWhxQlUrL3l3VjdXZzZPNVJBeS95UmlXWFpJbjNNRzd1emR4SURjakRWbm1RUzN2NE9LNy9kMTFkbkhoQzNZd1FNUG5ia3QwKy9vS2ZZVi9PTXR4TlVRbmtZTy9MYnAxL1FVK3lyZWNiYkNTcWhQSnlQVkRjQlN1Z1AzRENZMWttbkJYTzVjbFZWMWFpMVJnSEFvSUE2bUtLR0FBQUFZTnBNQkVCSUN1SVVkWndkbTJpNkkwTHhFQkVCUkF3QUlCSUVDV1VBQUxBVERjSllERFJWSkUyUGFoTFVSWkRqNHFJQUFESnh3WFZXcXhEZElkY3RHUnNpOFlHTlJDbEIwSUN4QTlFbEtRQzZKaWpTSUtOSGZKbklsTGtwT1pKMzVOaWQxbVJOVFJSRCt0NW5BOURlSFlNSGlFLzZFWm81UzQ3WDBlQXBjKzVFQ1k3cWNpYjlwOTdYMElaYkkzVDVjblhvWEM4UFVTYW1ONG0wSkx0K2REZllubXVuUTBPald3Yytkc1RIelM4WUY5Wml4TzA5UWtRUFkwZDgzUHlDY1dVdFJwemVJMFEwNXl2Vld3WWdBZFVvQVc1WVRDdUxtTXhrdVZ5NXFxcHFqR0FCd0JnVndHSXhxZ0FBQUdBaUNpQUljVURvZUJNYnhNY3BVQ29NUXN1Q0VBQUFKeEpuWkFBQUlDN2l4R01CWWlEZDZobVZvbmhrbUs5Vmc3dUxWUms4bWRuUGs2MTI4Z0xweXk0bVJWNkZ6akl5U2JiVEFjSHZ0dEhoQ0FvazN1TzUwdGZXRDJKV2xWeEZxb1YyT0M5MWUxQWZ3a0k5K09ydi85c1ZHL0xCc0t1aFFDMHV0bFd6Tys4NWkrRzJ5ZWJLWlVhRk5ubHVETk5ERzNiMmZFR2dOZXRjQnFDSnlSNTJCTXZETjVncGhtWjN4OFg3bFdnZHdvNWdlZm9HTThuUTdPNjRlTCtJbnZZdkFBRGJoamtZNnJSSlFTUGxjdVdxcXFLYUFBRFVzTnFzQWdBQUFHQ3pxZ0J5UUtnZ0xvaVJGQjlOMkhUVGFWeEpXMVhWYlRCcXpGUUZBU0ExR2dFQVJKMklCUUFnM1I3ZEhtMFVBaUFjY1Z5Y0RIaWRaVjMwVUFVb1FhUmdWWWl1U0RCeW1NOUZsYVRiSUFKRzVpQXdBb0NGTktIQWhBc1FZQkFlQXJhYnRQd1pLWXlRd0haVS9aVFhIVWFyU0F0R3piSStjT0xLaDFuNzlhRzZMTTNqQXJlanV5aUhYZExOUXZzSTNNNVgzWVNJQ1FqbzNDWlVSMXJLRVExbFhZb3JxakdvUi8xNDBQTXdPcHhsNDV4a0FCNTJSUHZETjZndTVqVjl3Nmw4SzVFNmhDSFIvdlFEcW90NVRkOTBLdDlLSkEvN0k5VXRBeUFRUFFnQzZEUHRUWmtjY1c1VlZWWEZpQldMQWxnVkJMQmJIUkZUQUFBQVVEVU5GQUpJQnVuVlNLc1FpZUJvb0I2ZGJyYzYyblVUQU14ckJRQUFjSmd3UVd5SXlYbW5WQ1ZOT3EwVVJoQWhBd0IwMnJZQUpZRGRMeXJsTUczanZmdDhLWU9URko0QkdFY0FBQXJSV1lBUUVqUVJBUG9NZ0wrMTJ3WUJQTXpGRkdKSlNLSHljck93QXlFQWNUUFpFSGdmUGZjWDlEb0l3d250dTJvY1RYNFF3M0VJclpXbUkxeXo2allRb1hWdmxWNTAvK3F0alZYclltMjdsNzdsR0RBQnFIVlpBVDUyUk9mTEwraEdYTk9KMDRWb2luQ25zU000bjM1Qk4rSWFacnhkaUtaZy83US9VcjBaZ0F4TVFyc0twR2xUUGpqSFhFTlZWVEVpaWdLb05RSWdZckhaRUFBQUFJREVoQVNORUxhSmpWaWhDY09FVXJUVmFhc2lBZWowNkJZQUFGQjZUSlVTQUVHQVhXZTQwTmd3SndhNjZhUUpFQkxCWlhFSDV4ckIrUTdQQ2RRb29HQ2U2bEZVNmFBRUpkNFFnS28rQTVKcnF0ZVZzVDFuRTNpeUQ4cmZCUGloYTllckpxYSt1dERXamx6Zkd3aGlEQktBODBRanZYbjVWYUc2Y3MwV0FhTVVmWDFITWFpWlhVYjdqSkJNVjF2TG5zNVdSdmM5Y3NDRnpFalZCM3pCTlQ1MkJPZmRENmhkdEdzYW5vNTRTZXN3ZGdUbjNRK29YYlJyR0c3SHZLUjFPQitwM2dRb0E3Tnd3MkFWektoTnpJYVl5MVZWVlRFb1JnQUFxNEJZRFd1am9RQUFBQlhXU2dRQUFBREJhcWdnSkJPREFwSWlRWHdRNXhKYW9RRUVBQUFvU0R3QndDWW9SYVJubXhaN0ZtaXFSemNvRkl3di9sZ1hxV0k2NXgxT1h5L01MMkpvWDhRV0dCc0ZndW9UQ2QwTW1FWVU0bWc5Q1E1R1lJMVFRcW5QSnQwUEkza3VhZ0ZDRnNmNVZobkkxWW5ScVA1WEloMmh0dStYNzJaNHJjbG1HeHpHbzZqRXFlbTZqUTV6UXB6UjZGOEF1SWFJMGJUd1pyelE3MXR4TFFjRUF6NTJSTnVuWCtDdm1LL205TGNMNzVqQmpDSEI5dTBYK01QbXE5bjk3VUk3eWtQN2x1cE5nQ3pkME1PRTA4b3JreFZ6VlZWVmpNR2lBQmhqTEFDZ1dGQ0FvSnFlM1hRNnVoSEZSd0lJQTRjS2hESGdLbUxpUXdRQUFBQkVFNDlHQVFBQXdwalloTUpnTk1qUWdXak5vTk1BcFdmVDdVQVZNSEV4TWxUMDB3RGhsRWJWdFVxamlPanVFMEdnSG1tOXlSSStod1liVTlNV29vQ2hrWEd3U2xpT2UzNjNFN0NMUmE2QWxuK2F5Mmw4TGRWT2pMSi9TNmROdGVBbjhPQm9oeHhNbDFrN1pqZEtlaTNkWmFpYmdyLzNqbXVocDdjMzQ0MFVuRGwwVzdUdzhKZUJIU0FEUG5ZRWx3Ky9vSFl5SDl1dXg4V29ST0JoN0FndW4zNUI3ZEI4YkRzZkY2TVNnYWZ6bGVxV0FKRkExaHNBWnhWc21temFDSmFMVlZWVk1RWVJBRENJQWNCZ0FRQUFBRUFNdzJhSUVJUkJiVWdrWVd3UWpjYkZTN0lkT2doc1N3RGdhSmlJQkFBQUlNVXBZV0F5QUNBSUVvM0lBRndJRUkwZVpRSWhCbDZoZEFlbkRiZmJTS05OMHdtUlJDeDlVbEpHaGpLS2NXQUdYaGl1Tm1DZ3VVYkUvTkR4Q3RvYU9XcElGa2VZT0x1TDl0SVQvWm1ML2JYWGNobmZxVG1heXNKN3ZJcjRpVHo5N2pISjdFdjRHZ0F1TndXM3d4M0hNY2Q4TGlrOHVJbUI4cGIrcWxNdE56aTFZbk1rRVZDaEFUNTJoTGUzSDVBM21xL2t6c2ZKbVJDbXNTTzh2ZjJBdk1sOEpYZWVUbzhKWWRodjFDMERTTXhCbTltMDhrWW9sNHRWVlJWcjFGZ1ZBR05VQVFBVTE5RWlJTnNvcG9wWWhTR0JFN1diU3FxNmliUU5nQmdsRWg4TEFBQUFzVEZWVWdBQUFFQ09WQmtCVUJJQWtEUkVpc2RBM2phbHA3WXBRR280S2pWbkM3MEdLazZKSzFWVmJZQlhRQVl5TGl5d1FxbDExNTNTZ0RQZ3NCNndZQ25NRkZ2ZDFkcWZkRjdkeGVKYStvY3cwRzlCVDdheXhMYUpOL2JoNitqS1JERTRCcm9HQ29CUmhaekZFS3FkbmRNQnNvbXYrK2MxVGZMdzhWSFFVL21rUEJUczVtMUxXalY4QUQ1MlJOZTNYNUFQc2c3UGVMdHdwa1RpYWV5SXJtKy9JQjlrSFo3eGRtRlBpYVRUK1JDMUpVQUowNFoyV3BzMmltS3VxcXFxMXFvaUFHckZDQ0NpTmpzQWdGQWdKeExqa0JnVGhvVHhWc1lLWk1EQTduWjZGQUFBd0FsaVlnd0FBS0NZeEtNQzhLRzB0ZHFiQkRzTlZOT2tVNEFVRVVUb3hDZE9DSjJvbEZUMUtFMFRnbEJLZ29VQkFCd2dBeHRkRVBNbTROYUhTcklHbzFrNEVEQ2lHb0c4aENuWEpwWWJiMWRhTU5mZk1iQm44ZTNoVWVMNzB4RU5iTE9wc2J2dWV2Y3pvUHZZZ01EUHFMSjlkMzR0c2RrRXNsMzZBZnJoOWk1c2IyMXIydzZYUXdNQlBuWmtqNWZmZ1luYXVwMjRuYkRJUEl3ZDZlUEQ3OEJFYlQzdXVKMW1KdURoWEcxaWdhSUd3SzZOcGxGUmVXaElxS3FpRG9iZFZBV3dPSmdBWWpGV0FBQ0JDQ1B4TVk1R2lWVlVZYXlqVXB5SlJJVUJBTUw0V0FFQW9MbStlcTBBa0t1MjZWa3lPQ2hwZW1vU0NpOU1BcVNxUnhzZ1ZRQjZtcUJuZERzSU1UZ2dDQU1HdExXQVFnS01vQlFpUXkrcUFqWVpSWXF4VXZMRmwrZ2UzdVpjdFVXczJMMlJGNUpIK0RiR2dFR3NVNFNlT1dCZFR3T3lGeU1BSUNKeUphMmJjWVNNRGNLdys1UnNCWEtnVzI3VU1WZG56Y2xZQ2JUc0lqSjRhaW9oaDFab1YxNGdrVFIwcUVqQVJnQStkbVNQcDE5UUM3V3IyZkc0Y0UrU25zYU83UEh3QytxZ2RqVXpQMTA0SlltYnhwZFFMNEFFcVFiQVhnVzdaazFZUlZVdVYxVlZCY1dvQXFCWUZBQkZBQUFBQUZERGNEQUphYXB0VlRmU2JkdE9rN2FhUnRKTnRRQkFWRE1DQUFDcVo5dERBRE9XNllRYUZnbkJKS0lBUk5OUmtVS0E0QitLU3NjQVlJaVJMU1owWUVBZ0FtQjVFSWhrdFY3V3RRenZBQkNSNGQrTS9xa2VMZUxQQVFiT2FMUllKUGRiWFRHajhLb1RIQVQzeWlVVm54WWZKcU15bGY1MXAyYmI1QXdHY09DQWFxY2p3UlFrekozemV6QXRvb1g0ZlJZSk9YVG5ncjNYQnB2akZteWdCRDUycEkrWFh6QUh0ZlhZOFhqZ0xDV29wN0VqZmJ6OGdqbWtyY2VPdHdmT1VnTHJNRDVFMUFXUVdIQW1uSFlxYjNMbHFxcXFZQzFZQUl3QlFLM3E2QWdBRU5CcXVzbHA5ZFRRMWFrU0VnQkFYRFNNQUFBQVFGU3hjUVlBQUlpSlNUd21CQUFUeElVaElIWWZxSjdWQTBBQUd3Z3hvV2lmZ211RUZNQWJTSys2WlV0QzVZd1lnb1BlNEhvaENjeVAyQkQyZS8vWXNmZmdvQndReW0yU082VXVuU0FiaXVhbkc3R1FjZmNKRHVYMDNSUWxqYTdyZGo1WjZKOURESHd3eWpZT05lckVEV1dXMG54M3QvU0hWMGV1d3piLzVEcmt0eVdJRW10SWhrWlFQb1kwejVlL3ZwRnJLbm03TlZzVWhyR2pmajc5OVlOY1U4bkhyZG1pTURRL1JOUUxFTEF0R05NR3krUXc1YXFFcXFxSWRZMVJBRlFWUUVYc2pnb0FSRkpSbHRwVXF2elcvdU1lb0RxZEZnRFE1cXJiQWdBQVRoREVJY0NoUkxycEJseS9oQWZQOFhwQnhJQlVISHNVWUpCNDBnTFpJUlBFQWt3Rjloa1phNURHWVloSmlWV1NNUWhuQTVtaWFRMGpYNEJDZStwZ3JqUzdacUJiT0hHVlluVThwL1o3YytkTGEvejZ1dEx6N0tkaFk1Q0ZMMW5KcEpsTVkwMDZjZ2VNYk5qT3lNSWYrTzZPNHFwMXJ6bDN5SFMvQWZyejhXS1owSWxNckU1Qjg3T3RkMEVKYkFBK2RxVHZUNytnYnNqajluUmNQRHdTVDJOSCt2N3dDL3FHWE1jejNFN3pTRFNORDFIVVNpQmhNM0Jxb3dtcmpEalhFQnVxcWlLcUZnT0FWUkZBWTZNTk13SUFCQldscVVicFZxVXRaVkZObzFNQXdBUkRBUUFBUUlwTEVBc0EwTFk5OVFBN0ExVnRPcUlLcmhTQU5OMjJxUUxBTGJwa242eURrUlhBRlFHS0ZkbEJHQVpDQWdRVXhvb2IzSmhpTUNySFV2V1NUNTdXR29BV1QwcUNzeVVNTkhSczk1UGhhSXROV0ltZitQWWdQUVlrR1VtMFZmd1UrczVTa0toRUxrZlB0OXZUWnlTTUFEOFMxb1crd3o4WVJ3N3cwWnlzTnk2SElEZjNnd0YvTm8rdzJCaHFTbEVScVdwazU1eldBQWNFUG5iVXo1ZmZmQ0hYZHVweGNYcG05RFIyMU0rbjMveUlhenZkY1hGNlppemppMG90UUFLaUJzQWNKTlBLd3FwUjVSS3FxcW9xUmcwV1FNVXFBRVl0QmdBQUFGRERzQ0VRaXJaSkpkR1JidGEwTGxvQ0FFQWtvUUVBQUFBbGpCSUIwSkFrVGROTmhkck9iL0h5eFVMQWVGUHI5MVZOTEFzcGtLUkJwWktxckJZREpDdUJBQUtkazlOL2NuWFl2cVlYZHVkbWRlaFdlaTIyTWF4RTIvdnExTmx5WkJsWklHRXE5M3kyNTNEMnRJVnpZSFNkREd2V2x5dnNzM1FyN1dkNFhuZk5oczZWbUlEaFVFQ05wYjM3M1B5Yi96RFF2WXh1QXRYNGJOMlJKaU5tOEQ0LzFQaHVFOFNNWkFCUFoyZFRBQVJHNGdFQUFBQUFBSW5EQXN3RUFBQUFVWUV5RWlIbDZ1Ymw2T3ZoN04vcDUrcmw1ZWJmNDk3ZTc5ZmEyY0xFeWIyOXdzVEZ3cUErZHZUUHArQ2I1MmN0N25SOGFRYWN4bzd4ZWZPYkI3SVdKOTIrTkFOT2djY2tZSHB3d3lDb1JwTUM1a2dsNUtxcWltRTRPSW9DSUhZQXhEVFVFQUFBQUZUVlJBQmtucGNjVEdoWlZJKzJsQUFBSUVvaU1nRFFWTTlPUnlLa2JkT2pLUlJkQUtEcHFBb0JIY1V2YW1YRTNnanBJY2N1RTZFQmxDMk1zRWFoVTJBd0JJaFpvcFM4UndES2poRysvbTZETlpwc2drazE2NERwRlRqR0NBdmIvdlBrZkpWK1lWcUJ3UHVXbklSa2VBZ3ZlZzZIanZkWFAxcDMxdFZGOFJKcEdXaGFOWTErMS9TSERwMFhkaGhTckhacmptTVJnaEFYWDV2TmdYczczUDIxSTZJQVBuWmtIeDkrZ1QvSXV2MXJ4NXNURERDTUhjWEhoMStRTjJTZGZzcjJTWlFIeGtlb0tRTVFvQTlud21iVEtPS3FoS3FxWWhWckZRQ3hIUUJIRmhsTUFBQkVRc2lNRWJWSmI1MnFxZ1lBUVBXRUFnQUFBTVZVRWdBQUFHRXdOQm9oSlJlcTdiU3Q4RVF2Z05KcENTZ2tMSGVuWlFYZ1dFY09ySENSSlNNSDhSQXBsM1FaWTF1MlYxRlYrNVNCajFQQzRFMW11RHZWczZFd05LL055dTY1dWd2eEU3VS8yLzJMYUZyTmZYSzdoMnhrOUFvakxJdnJ5K256ZGZUTkc5RVFDZUtWUXFJT3pnZ2J1MmhvV1RCMlFhMmNWdVJiRUJmTVRsR2dubmEwZWFaMlYxaEo4R2srdEhBR1BuWVU3N2RmRUEvRWRLZmpLbWJ1YWV3bzNtKy9JQjZJNlU2M3F6UnpUNHkzVUU4Q0JHZmFZSWxHSk9jYXFxb0tvY1lZQkVERVdnU1VjZDNVSEVPMW81V3FiZ3F3RWsrWUNBSUFBQ0JYR1pNekFBQUFRVFJoQVFBQXNCT05KekFib0NwNjlLeWlaR200aUpUKy8xR0FKbmtVZ3lvQWtBTEJRQUI3VkhWR3F1eENHSGpGRHdCalNoQ1lKbFVTWGo2b2hvMGQ3eTkySVJ3V2hvU3YyMCtoV3QzcGwrOEpJYi84SEpmdi9SZHNnYmtGSU1wb1NKNHE0em11REcvZXRwemxoSGRMSEd3QnRxc0pvR1FrNHVBNEY4YUxnN2hoMDVYeGdXclVvblhwRk15NnlUeWZxV2srZHF6M3U5K1lFTWxkdGk4YWlZZXhZNzFmL01hQlNPNTBmSzBwODVRZm9aNEFLRUFmenJRMktXaEVoRmhWVlZVVU1WWUFFS3NBV0V3eERBVUFBWElLQlFCQVlHWFFrTUlHQUZCYVBBWUFBSUFnR2c4QUFHQWxHaGVHQUlhZ1RhNHFDK3JXQkxvcEtRQ2lNQ29pRitEeHhOT25ZaDNIcGE0dXg3NlF2SldVSUVSQWdWbUpnWklQcE9DNnlBRXNCQ1l5c2d2MnRNVEZhdlFCTUpMWFludENYY3AxSU52c3dxTjZMTHI4U2RidmMrL0JuK2dYQzVHaGZjaEd5Qkc3NVhkd1NBWjROOEFtdCtxRmVSK2pHcDlXYUxuVkhHeWs4MnFrbmYyQk1DREdZVy9TeVpRNFBuWjB6NmZnQy9MOU1kM2h1TXEreUR5TkhkM3o0UmZraTVpTzR5cDdKWEVIK2hjQWdBbllOV3JDS29wVVFsVlZGUVVBQUdMQjBRWUFJRUJJYjVNUnhMWkRJTFRRb2ROb0JZQlFoUVFBVUlKSUNBQ0E2bGs5QVVEU3M3cUF3d29zbGhRWUVIaXVCVlNxMHdBQkJGOUhrRkdvNUFpOExIY1FRbUN3Z0xTZnNRU0NCQnBRWUVvdjE3c1E5MXN3bUxCbVk5ZlMzNS9MU1k4SjhoRGJFV3hoWTdRQ2ZoVTZ2MXRuSXV2SjNucnVuNC94YXY5eVdhNVg5VVlpSlhZaDdSQitLQkFhZEVHM3NUWFNscmxycUxvUkxWakcvSFNPeFZpUWVSN204cjRuTzhlWlBmVkNNbVNjQW41MmRCOXZBZi9BNFkrM2Q3aDFLU2toWURvN3VvOFBBZi9BNFkrM3Q2TkxDUTlCVS9RSEFBQXFrUUJuV29OaEZhVXE1cUdxS29RQ0FBQlJBd0FBQUlDTURiVXVJWTFFWkJnOE9xa1ZBQWdGQU1ERUl3QUFBSENjWWdFQUFNQk9iRHBBQ1VnNlNMbEVSRjRDR1dFZ0FFanYrWXQvcFFrTUVIaExKZ2pURlJqZ1Z1NFQ5eHhpQUNoQXNrU2tFQVFnRSswWU4wY1hqMGtZL1ltTXJSOVRIL1pjMlRqRksyaVNSS1pOck1wbWpTK005Qnc4K2NWQ3NuaHRJeUZSdjR5Rzk1SDdpemhOYkNXakNVRFIwVW95RkpxR24vY3VsaXQwQzNxdGZYVVhWc2UwcUJlMU9Qam1XYmcwbUFZK2R2U1BwMStnSDBSeEhOY0xraHpHanY3eEVueUJmaitLVTdickJVbE96RDhCQU02c3NyQ0thRlc1Q3FrcUNnQVFFT0JIZ0N4c0JTb3dZTkNvUWdDQVZnSkVFeE1yQXdBQWdCT0RBUUFBSUJLbkVBQUFBQ1hxd0FRQUJEYWdtcDYyVWdLU3IrODBnWkhwYzNUcWF4dGZrY1FTY0F5T2JXekloZzREUTRsTno0OFNwV3d5VEFHU0RIMUxHbm0xR1dORE81OVBRcHQzZ2JrTmUrWm5EZTIxdmQ3blBDMFE1VkJ6alZmVjZmaTRYNU8yaTNuVTlOOTJOTm9QdEJ2WE1FUFVNSnkyOHE3eWErQVkxVTZMdDY0ZkdkZjV3ZkY3WUxMVXplU1lsZ0xzMEFBK2R2VFBwNEJmcHgvRHliZER6d0RUMk5FL1B3VDhnb1EvaGhPbkM4R0xSQU9GZmdJQXRLdEFtdFVvVTFXNXFxb29BZ0FBQUFDR0lTSkEraDRwS1BwK0ZwM01CdFFDZ1BCU0FRZ1RqY1lJQUFDMFBmc0JBQUJXb3BJQWFCZ2hoUjVXRXdnOERLQjBReXNvcGZvWE02d0EyRzBNbEJuSnBRS0JoWkl3SmdTakJEQ0ExMlEwQ1ZXbzhFcVRycmlRWWlIQnpWOFlIdzlyeFBTSkpjYk1IYk1meGZkWFRUMjllcnQvM1pNRHFXUjR2SGFQMzA0blJtTDlYMU54TTlzL2cyRlBmdnkwcXJwUTZVb1RYQXM0RWJaaURxRHY2cHBSbVI2dXhUK0g2OXZTM2FrU09UMkVXWUFTaGIxRDIxNTJYQjZuNEtmbng3RFQ3YzJ3S2s1bHgrVnhDbjU2ZmpRN2JDOVlGU2Y4Q3dEQWdpV29ScE9DQnEwcW9hcXFxQVFBQUJYVFlxSUF3TTRCaDZrcjBFbHpTd21Ba0RvcEFVQmhoY29VQUFDQURFR2hBS0NwcGtkVEVxVXVLOXFxUUNUSWc1Qkd0d1NvSUhDNFJjVFhleFlnclk2S1l2YzhCMVhDVFd5QU84Vk5TQU1RR2dPV1dvK1Bsazh2aWlQVUxzemUzc1d4RWl1UHRuUEtjK2RLYlhRWEN3L2R5a3IxbFFCekN5eFo5RTY1VjZxNzlSYlN0RnI0VTFHUDBBSEE0U0ZzOW5aTDc5Z3dCUGRnSm8wNU1oem16VWNheFdHa0pER2ZJOVBnd3dCZWRxeVBwK0FIOVB2Ui9OamVYRkFheW83MWNSZC9RQ0hFOEhXOFMwTjVvT0FuQU1Db0VVdU5JcFhBcXBDcW9nQUFBT0JVeGdvQm5WWW45QUFJWVVBQVJNTEV4QUFBQU5LdW1BTUFWTnN6QVlEcVZNOEFobWdWWVVBUUJoUllpck5IUUx4R0NBUmF2ckxJUmZJcGdiN1hwMUFGMHBnQWtpenduRnJNYjRNbkFZcHhNRVlPNlgwbWlRNzlBb2Z1TVhhMDY5T1J1Nlk4WGc2MWJaazBJN0xBRWdvaUM0ZEhxN0tuSnl6SDRYSlYrRitQVHIwcW5MMUNQVXhZbHhkRDlXZVRIaHlpR2JMWU00VHEyallYTGs1R3UzUHJwbjNMWmpOa3dZdHlLQzdzNGEvK3BpVVNIR2pWQVg1MkxPKzcrQVdLRU1kUGU3cWVMakpQWjhmeWZnajRCUXAvSEQvbGRqMWZaSjJndDFDUEJCSmpGaldwalZTVlVGVlYxQXBHQlVBczVNWU5RR0lTRXdVQUFLVHRXUUJBTmQwQUFBQWNIdzBBUUZEMGJneGFneUJRQUNnZkp5RWcwblFBS01DM1BjaUVwNERIeTVNMExNN29TOU43akRURnhiT3Jhd2Uwb0hGV1RJQTFha214QlNERFhCUGVGODRYMGNuZnFjTkNPTEFNOTNWc1lqL3RQZHArSDJ2YlgwM294TWRYcmVIemxpeUJaV01jMldNUmI3WEV1WE5PcEJLdncwNGt5WmdDd05FQXRJcFNPSk1LQjlOQkNtVWt4M1kxNmVjMXd3bFI1OU50TTAzY3hqREVBVjUyN0srcmdEL0ZIOU5kYnAraFBKVWRwK2RXL0lHQWhPMGV0NC9TQU1EcUk3SW1BQUVtNGRSR2swcW5xcUdxcW1KYkFRRFlyZ0RaYWlJQUFNQUdnUkVwQXdBQzRnd0FBQUJRR1FNQVBmUm82d0RSb21LeGJDb1ZJS05lQXRKVmJTRXBCU28yTkVuZ2hVeFZpeFBnQ1JlbWtYakl1SlhwSmlKVjZrcUxlaUVkSVZrTVFGdEd4a1QxaWQ5WUdTbGNGcTEyT25IUy8yVFZlODFmYnFuTzNlWDRWVTZYNnlRVnp1SGRZUG14QU51YXZLekpLOWVQZ2h5TC9XaTcvcjMrdXBIMy9sWWtPeEF5RzZpNlEzMldkbVJNK3NXYVJ0RTVQekthS25WZmZjTzNVTlh1N3B1TmdLdXpBWDUyWEorSCtBY0tFY2RPdHpjblZSN09qdXZyOEFmMGh6anU5dmJtSk1vVDlVM1dxUUNnT1dHRE9jcEk1YXBDcW9veHh4RVJBQlVMQURDQXZDY0JFQ2FNQlFBQXFQUjIrd0NnWDZvR0FJQm9wREloU1luUjlBYUJVL0pKSW5saEF3Q3ljQ0RMYXRaQmdHRXdJRnRJTDZFMEFyT3NiYnBRMVJoZ1NqRkF6akJUckRSVUhBb0pFVXNaTEs2VFk2emw4WmQ3U3RmMlJuWmNyTzdNWWYxRlMxNHg2MVl4VVhPSWRuUnNaR3g0OXIxQXo4L2s5bXZDUld2UjZqbDRJWGVxWjFVWEd1d2VsME1ZMWxoWE9XZXM2V2cycnY3d3JFemZ5WnF2dWFRTlllOVdYTE1iU2g4K2hwd2VGL0VMUkNEMTdYYXYzNXpFUUtheDQzVGZDdmdGd2ovMTZYYldid1ppSUJPTUhoT0FCYnZXQmpXS1ZBbENoVlFWc1dxS0FHRFlBRkJScXdJVWdBYkFTQkFDQU9EaEJRQUFLcDBFQUhSN2RBcFFPbFYwa1ExUXBPaXBLQ2dCRWR4emxNSnlYUy9QQ1lRZEFsa081TmFLUWk5cTBwUCt1NCtueEJTaVhKcVZ0Kzk1NlNLbWYrejNQRi81bzV1VGI4aENQeHE3ak5ZMWFldmhZdUU2TXp4TlJyQmxtZGdXaUFsRi85MDJFaGpCSTUyWWxZWDB6djNmejhiRitvN1ZSMVNqbTZERUtZQzV1K3k0RCsvb1hMM3pxQXp6NU1HazdlTC9iMWdUdGxwVGdRRE1mbmFjWGpjQnYwRG9wMjdmZEtZSDNyblNkSGFjWGpjQnYwRDRwN3U5bmZtaG1DdE5NTGlZQUNOcWRHcEVEVlZDUlpDcTVtdzIxRXdCeUtiTkVLU0ZKU1EwM1U0REFGUjdWUUFBYlhVQUFBQ0VvY01CQUl4UmNZbDJkNkFTY1kwQ3FsWXJBUVJBQVFRRnduTFo3Q0pJQ3VwS0dNT2lKRnA2cWVJMjVPT2l6M3R2ck5vUjhsVkpBYTY4QUxhd0JRNWoxK1JZSlgwZ0ZTcjEyTVQzL2lFVjVCQzdLTlBmYzMrWTB3RWJXNzRGYU9SOExZODg1bUU3Ukt2VGtXY2tQdjk5dVFXa0kxdTZSck9CeldIWURoRDFodm5WUVI3Q29XQWtoTDE3aG40K08yL2IyemxhaHcxZWhwd2ZwL2dIRUNSdTczVFdiLzVoSUVQWmNYNXN4VDhnUXh6dmNpOXZWbUZvZ0I0Q01HRFhzRk1qcXFweWthb0tabUlpQW9CaVUwQnFUb29DQUFBbEFEQTRGQU1BUUtjYUFLQzZuUUlFSUo1QW9VTWJ4TTdBaWxJQktNQXJSa0xqRmJFeWZQS1oxYVBWcFZZWjk1SkxTdTZFSVV5VDkrcUhudjlHN3FIOUtkVDJjUnlJWDQvTVk5ZWNYcXpVdG9keVhsMzVDcWYwaTdvajlWYjM1OXd0enBNakhYMS8rOHpLOE9WNlhVUEZ0dm85amt6MC9HQ3dMTjFaNFE0RWJnQk5OYTA5R21YeTBjeGFZNjNJZEN6citzOTAzeTdPcFpyR3ZTVHZCa1VBZm5aODNDWi92RU1Dczl6THEwRVN5Y1BaOFhGYkJEOWVQeUhZenZKcUlvMjhBUVkzQVpyVDJ1bU1WQTFWVlJXc1loRUJRSzBHQUdBbEFISHhCZ0FBdEwxTkFFQ0VBZ0FBbG9rRHdBQzFhSmFsbEE1QXV4cEFPWUFFVDlnQWpFSXlwS0VHVUtkWEVpeFBBWWJ4RWtNWE5CUms0anRwR0FUVmk0cGxybm5Fd2cxa3ZWTnJUeDlPNDZzLzZkTjZoemduRTNMeGVCK3JsaGUvOCtwYW1hLytYaGliTmpaQ3dJUFI0WHozNC8yZXlJL0l0bjZ0MjN6NHVzMWdNTm9nYjBYcmlCazA5dEVNMC94MERxUE51dklwUjc1UnZwK0ZIUHNPL24yT3VBbFg1eTlxSUFBK2RoeGZGMzJ1R1NUeWRsenp1ZVF3ZGh3ZlczMnZBaEw1ZWkvWDFLSTR3ZUJDZ05Gb1JGUnFwQnFxUXFvS2xiVlJVd0FzYWlnQTBpdW9wcHNDQUZ4ckFRRHFDZ0RRVFJjQXFETUhsWDdUNlVKUlpraUlRQkNzQUxoRWdQU2VVcEp4VnB1VTRwb2p0ZW82Y3c3bEErdWZFWVNtTUJ1L3p4UlBObFVlWmc1bVhCRzdibHlJdlJvWTFXVitlKzJKWlI1L3ZqR3U3WE8yWTk1aE9Pd2FDL1BZc2hEUUwzYVdlN0IvUFQwbkxSZXhHSFFyZDlHcTY1bThjOGdOQ0J6ZXdNS1BjRklJZVUrUGpyMjVXaWNpL284SkMyT1FwYW4zVlhxTEhYdlQyQUErZHB6dmg3N1hBaEp1YjgrNVJVVnBHanZPOTBQZmF3RUpUMTludnJDSzBnU0Rtd0JqRm5WcTBxR3FvVUtxQ3FhalRRVUFiQUFBV2dBNFBvb0JBR0NtZHdrQTBPa1hBQUNBK0lvQUFIQ2h6UkNIZ1RBQ2dhNGE2QVVBQ1F5UjFiUnNURTU1Z2ZTRXhwQ2xra2xYaTFzWlZTWXd3MjRLZ0F0cU40cnovdTFzSDU3aEVRQUlTWktNc2NVclAzci84dWpTMUU2V3d0RjF6dSs0emlmaG9jd212dzNHZDB1TmU0aE1PT1c4cHdNSTlBRENDQnNYN2VZNWxONGZScUVCZ01rMEQrYnRDa05TRW52YmZEV3Rmb2gxQ0pVZ0xvNU4zdVhjMk5rUXdRQWVkdHplRjcwdkJDTGJqb3U1TUlRZHQvZFo3d3RGUk1mdFlpNE1NTHB0QUxhUlNXZVNxcUVLcWFwaU9KaFdBWEkyTGFnWVpFZTRaWVF3a2ZoSUVJb0NBUFFyQVlCNGFRRG9MenF0V0VBWERBQmdBa2VWRkZGSUZDSURxbFlzQjBacmlVS0dOcklYUUpSbG53UUdFMEREa09uR0VYaWh1cnV6cmJ4aEtqZkZUb2FYb3pxUEFUaFRUd0ljWGJac01QSjVaVDFTcVNnb2txL3hoN003Nlg5MUhPdWtiVzl5ZDBPYXZ6NldpMU9mTWpTandxd1N4Z2c0SEt1UlgxMVg3VWNqZFNkcEE4MjVTTTROY1JscERvYXlIMXlYbkR1RG1HcTlYMmpLejNYYUpJT0ZrK3B5VDRaUWo5dEIyeGJnREQ1Mi9OeW1MeThrSmNmYlRXUE1OSGI4M0JaZThmNms0SGlLb3pFVEdNMUdGRkxwS0NSVVZWVVZiWThEZEp2K2hINm4weHNBUU5PQkE0QUxBT2pOSlJQTk9wUlpaQ1pBdGxlbUpvZmZHcElubWJBQkFBU2dBT2k3NEZJdjdlR2dNdjI2dGJXcGlvZjhRYkxwMXJUbjl4bHlPR25ySk1WeGtoSmZJR0ZKUnQwbkx1eWZqWkNRYndEYncrTEVjeWNteDJvYmJLbWhWRzFpNTlmUDB3UjYwdWZhODFXWG44a3dMQXp3NXRkK1pWS2VnVnNPNElCaVFSRGQwNjZXSS91ODlMOGUzRzhHWEd3aHBJcDlrU1RvZ0d4SGptQnloa1FBUG5iODNOWXZMeVExMjNUckNUR01IVCszalpmM0p3M0gxbDBRWXdBakd4R1ZtalN6cW9vZ1ZhVzYvUUoyejREcTBSWUFCUUFWQ2lpQTZnRndBQUNBTGdEQTIxck1wNmJDQTBsaUxBYzk5bnB0bEFFOUFRQXNhM0NBQVhwclVSU0lhWk9QNTZzenltYUduZFJ3TG5aZmJmTVhWenRkNUhnUVJoaFB0U1hWc0IySkwyRVE5cVBDOVgzMmU3NW82dldvNUVmWEdsczlJV3A2MDZjNzJTdTB4WnFDZTdRcWRaK0hGM21LWnV2cjlkK3VPK0RJTlZsb0laQnpYaDlqL2Nway82TERwQmZwOUlrTkM1MDhINTBvWHFXbTlUWG14OWdLRVRZK2R2eDc2Ry9zaUl3alBZYXg0OS9EZkgySDZIQmtRd3hnWkVTbFV1bEkxVlJWVlZ4bGN3cHRFclJWS3dBQUFBZHBDcUJKQUR3VE5NQlF3elRCVmJHaHhROEtSVnMzMHdaVzFkZEVhVjB3QTBCYm9GaXBvS25nMlVhdTVjajdwdC81b3hXbzRpRno4dDFURE5XbUQyY25WLy90OEpJU045V3NlanVZM3Q2M250Y2pPa0V1ZG1lN1pJNnRUU2ZmUXp6eDU4RjMyWkZqQjJ6QUJyRUtKQVBmTUVKMkozcFo5Q2Y3WHF4Y2oveW82RGJiYVJCb0FheVlCYmdZSm5HNXVZSlZhOU5pL3dtaDYxWFg2ZWVhQ2VTU2VWKzNOZFpnYnVRUFBuYjg5OVJmRmdRY0dNYU8vNTZhbC9VRGJwZ0FES2hVS3BWS3A4R3FYQ0ZWb1Iwb0pCZ0Y0S1NNQW9Rb3JjdTBnUnhxcHRjYWpFRzcrV2R2V0FETEd1b01BTEFBQXdCb3NOV005ZEl6RFZ6bE51bk5QNnZVN1pLVU5YUytQYmVTZnJJSFpNdENzRHBQclJuWi9iNFIrSlZsTUZKTmJjU3M0MWMvbjA4eFJlT2VSWlBrNzRVNytucWRmdzZkaWp1T2hWWk11WmxZNk1tRlFycDF4eTVHM0hZT0RNd2JCTGVIc2NMRDFrb2tjS2F2Nzl4eFJlbGViWCtZRDRHVjN3N2JaR2crZHZ6MzFMeXNIL0NFYWV6NDc2bDVXVC9nQ1JNQVZDcVZTcVV6VkxHcWtLcGFZUzBBMTZobGw1MnVJYWo0QjF6RGRsMkRhVmVBaVhSNkVMcUxNQUNnQUFERmNLcm92bUpwTWREVXJ5TXBVVjMwbTArU1M1N3VZVTVwcW1lcDNmMk1NQllXRjhLeUxBbkxPL2FlRnJxZHUxNllOc0hFdW1uY25FUHd6R0RoT3UyMzFDeWtkV2ZjMnlEeEM2bXBJMit2SytlZWFuMit4OHlBbDRScTVMcUFCVFE1Z1BaN1RlL2pqclczR3FseEMyTUxucEhBcmp5RTlxamFkdDQ5RmF5KzJkQUhQbmI4OTVTOHJCL3doR25zK08rcGVWay80SVlKd0lCS3BWS3BVUWFycXFxcVVBR2NvTFpnR2ZCVjhXUE9ueWZyQVk2Smo2eW5TYjE2Y2JLNzVzN3M3ZCtQeWc4NGtrWURHZ0NBWmU5aTd3VGNKODBVWEUyU3FWTDZkdjY0dlRVdFZyS2s2YXJtS2FwVEJvUUZGalovU1RLeWpXb0JUYTFFK1M5T3ZscUhBM2N6cnQzU09iWmNyTWNWNCtveW5VZVlIKzhwK2ZBc3g3UnIvMlhpQjZLUHBYNE9Ra0Z4R0dlQUFrYVI5RlRtU1dmNmFLMjltUDhkdENEWlJNdFFsR1RIaHhaL3FGOUJBOVlLUG5iODk5UzhyQjl3d3pSMi9QZVFYeFlFUEdFQ2dFcWx3bUlxbmFHcXFxb0tjTkg4b0N0NnF1MDNDemJFOUdGSkVxMnc2eTZGTVdnMGhvVUdBTENHdSt3MVZxc1gzTjgvT3llMWM3cktENFdLWjgzOXFJQ1pTZm9wZHAyb0pHUEoxaXVCa2JDRkxsbnBwdHowU04zOUtpeXpUekE4N1pIYmFWdndCZzNIY0I0NWpBd0xoWldYaXhVcFhwclhsTVg5OWwxcTVNNjBBR3BjaGtaam1rd2I1bmF0eGs1dk91ZlkrUnhhYTgrUnpCNE43YUVieDJZeVVrVWgySTBOUG5iODk1UzhyQjl3d3pSMi9QZlV2S3dmY0dBQ1ZDcVZTcVhTVkVKVkZWSlZBR0JaQUFWWUFBRGdEZHJCak9VODFCQlhMd3NMQzZsNTN4ZlNIVmJmQmFBQUJvT3hRQUhMWXo0V0grWEw5dmx4Vjd0UFZwRnREcUNIZGRxMHYrLy9RZmpreHllOCtnQVRneDFLV0ZNT3JIeUx2L3FmOFU3ejBIU09NVWFvVGtpNTQ0Ny9xOTRwZjd0NmVGaFl1dC92c1Fqb2VHSEthSDVialBnL0NCbWxjYVpRWi84WXdhME5BODFlZngzeXFIR0hDUGliWVJFQ3dUa0ZRdGZjUG5iODk1UmZGZ1E4WVJwVC9uZTZMMU1BQXdBd29GS3BWQ28xS3FxcXFpb0FVQUdvN0Zub1d1MTk4Wm9vNm01dyt6WnRPVTMwWVNQT29WRVBmVENhUngyZ3VHQ0JDNEJTcUV0VjYzSnZpMVZWVllQYUd1cTVUQlpYMDZMMjNkeVRsU0tMWGZ1MVFCSmd0RlpSVlAxVXFyMHEybThMb3k2WE9wMXJSemkra0ZQbXFuZ25PL0xtSmNlUTF5K2RYRHMyMVFyWFJhTW1HdGNkaUdzckp4azFRQUxRVUhiSFpENjYvdDd0MW5VeEtiSmJjbzMxY3c3VjhQVlpRNUtUTUFncUcxVStkdnozMUx5c0gzQmdHanYrZTVvdkV3SW1EQUFHVkNxVlNzM0VTbUJWU0ZWQkE0QUZYYTBEK0RBQWJCbnczTWtJeWp3MVptRDlrdHFvcHZpQWx4b1l1S3R5QVFBTFhNMW96RHZlV1ZhVEhMclBlbWJubnY1ZjdEMTg2NktHcTJzM05QU3BOYUcvU0NIWllLZS9EdXQ5TTlVUzQxYXFlemtNOFpIUE9KNmlxWllmTENQTWpaQ0UwZDZwcko1RTUyQ3VSK3R4M3dUdGg5YWUwVEVOUmZhaEFWdllEWWF0aUR0amIyZTVUSVBoazRDT3J3dmRRd2lSd3FrZm9RMjBjU0d3QVVvQVBuYjg5NVJmRmdROFlSbzcvbnRxWHRZUE9EQUJHRkNwVkNxVnBwbER4YXFxaWxnQUFBc1NheTN3NDRjZHFHakxXanQwMVMvNkFBMDZIZUFZYUM1YzZnTEFBQUFBNCtLRW9UK3VmbDlyR3hQb3JBU205enVHYjRlT3lWbDkvR25WYkxBVjNoSlUxMnBaU0FiTGNBRTJscjRzWkFSMnluOC85anF0bjR6VTd1S1dpMk9ud09IaXIzdVJKM3V4MXBWMU5jVk45ZkhrcVVhNjJmSTd0aDFoN3lKUkRBMklLWVNXWUJiSzhMVjQ5VWJ0enJucWpqcEZxeTJTNjloUFAyb3UzanRrL0E4K2R2ejNsRjhXQWc0TVk4ZC9UL05sUXNDRUFjQ0FTcVZTYVRvTnNWZ1ZVbFVEZ0VXREFDcUpDaStEMWpiUFpmRlhiMXZMaURxMHQ5dzlZR3Qxc0N3QVdBQkFBZFJCTmhSTndzeGI4Mm45c1pIVzBkbVF1SlRRYXhhYmZCcmFKRVh0cW5wR2hnQUpYNTkwZnIvK3d3WjBJZnRHQnNoTVg1MFFRUHF4MERVcjFnQ2QwTk56VGpJaEZiendldnI3WXFNdHF0V0JaUGRTZEdhdUtjQzcyV3hBaXNFUm1vbm1yMUMvSk1ONlFOdlFGRHY2akI5aU9zWmIrZDlDd0JzRWd5TlhBVDZtL045SC9BSURCakNXL085TVh6b0RiZ0FBR0ZCaE1RQlVxbGlKc0lvZ1ZTRVlBRkExQUgzRmlrcGVNRlRWVUtIcTFkWXdqalIzQVBSUHE5TU5Tenh4TERoNGoxZnQ2ZDdUbDZtbng4d0k4THdIN3BmSXJsL0xvajBmcGllWEM5ZUFEQUFTNlAzWk1zaXlESkRZcmFoVXZ2OFhxVlRPQ3d1YmRwaWVhRU1Ud05zMHZhbnJsa0I3UmVxUzFySHpjL0wybG90MWZTNVRCMW5PQ1ZRY2JBQT0nXG4iLCAiaW1wb3J0IHsgdHlwZSBUYXNrSXRlbSB9IGZyb20gJ1Rhc2tzJ1xuaW1wb3J0IHR5cGUgUG9tb2Rvcm9UaW1lclBsdWdpbiBmcm9tICdtYWluJ1xuaW1wb3J0IHsgVEZpbGUsIEtleW1hcCwgTWFya2Rvd25WaWV3IH0gZnJvbSAnb2JzaWRpYW4nXG5pbXBvcnQgeyBERVNFUklBTElaRVJTLCBQT01PRE9ST19SRUdFWCB9IGZyb20gJ3NlcmlhbGl6ZXInXG5pbXBvcnQge1xuICAgIHdyaXRhYmxlLFxuICAgIHR5cGUgUmVhZGFibGUsXG4gICAgdHlwZSBXcml0YWJsZSxcbiAgICB0eXBlIFVuc3Vic2NyaWJlcixcbn0gZnJvbSAnc3ZlbHRlL3N0b3JlJ1xuaW1wb3J0IHsgZXh0cmFjdFRhc2tDb21wb25lbnRzIH0gZnJvbSAndXRpbHMnXG5cbmV4cG9ydCB0eXBlIFRhc2tUcmFja2VyU3RhdGUgPSB7XG4gICAgdGFzaz86IFRhc2tJdGVtXG4gICAgZmlsZT86IFRGaWxlXG4gICAgcGlubmVkOiBib29sZWFuXG59XG5cbnR5cGUgVGFza1RyYWNrZXJTdG9yZSA9IFJlYWRhYmxlPFRhc2tUcmFja2VyU3RhdGU+XG5cbmNvbnN0IERFRkFVTFRfVFJBQ0tFUl9TVEFURTogVGFza1RyYWNrZXJTdGF0ZSA9IHtcbiAgICBwaW5uZWQ6IGZhbHNlLFxufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUYXNrVHJhY2tlciBpbXBsZW1lbnRzIFRhc2tUcmFja2VyU3RvcmUge1xuICAgIHByaXZhdGUgcGx1Z2luXG5cbiAgICBwcml2YXRlIHN0YXRlOiBUYXNrVHJhY2tlclN0YXRlXG5cbiAgICBwcml2YXRlIHN0b3JlOiBXcml0YWJsZTxUYXNrVHJhY2tlclN0YXRlPlxuXG4gICAgcHVibGljIHN1YnNjcmliZVxuXG4gICAgcHJpdmF0ZSB1bnN1YnNjcmliZXJzOiBVbnN1YnNjcmliZXJbXSA9IFtdXG5cbiAgICBjb25zdHJ1Y3RvcihwbHVnaW46IFBvbW9kb3JvVGltZXJQbHVnaW4pIHtcbiAgICAgICAgdGhpcy5wbHVnaW4gPSBwbHVnaW5cbiAgICAgICAgdGhpcy5zdGF0ZSA9IERFRkFVTFRfVFJBQ0tFUl9TVEFURVxuICAgICAgICB0aGlzLnN0b3JlID0gd3JpdGFibGUodGhpcy5zdGF0ZSlcbiAgICAgICAgdGhpcy5zdWJzY3JpYmUgPSB0aGlzLnN0b3JlLnN1YnNjcmliZVxuICAgICAgICB0aGlzLnVuc3Vic2NyaWJlcnMucHVzaChcbiAgICAgICAgICAgIHRoaXMuc3RvcmUuc3Vic2NyaWJlKChzdGF0ZSkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuc3RhdGUgPSBzdGF0ZVxuICAgICAgICAgICAgfSksXG4gICAgICAgIClcblxuICAgICAgICBwbHVnaW4ucmVnaXN0ZXJFdmVudChcbiAgICAgICAgICAgIC8vbG9hZHRhc2tzIG9uIGZpbGUgY2hhbmdlXG4gICAgICAgICAgICBwbHVnaW4uYXBwLndvcmtzcGFjZS5vbignYWN0aXZlLWxlYWYtY2hhbmdlJywgKCkgPT4ge1xuICAgICAgICAgICAgICAgIGxldCBmaWxlID0gdGhpcy5wbHVnaW4uYXBwLndvcmtzcGFjZS5nZXRBY3RpdmVGaWxlKClcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuc3RhdGUucGlubmVkKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3RvcmUudXBkYXRlKChzdGF0ZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHN0YXRlLmZpbGU/LnBhdGggIT09IGZpbGU/LnBhdGgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS50YXNrID0gdW5kZWZpbmVkXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5maWxlID0gZmlsZSA/PyBzdGF0ZS5maWxlXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gc3RhdGVcbiAgICAgICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KSxcbiAgICAgICAgKVxuXG4gICAgICAgIHBsdWdpbi5hcHAud29ya3NwYWNlLm9uTGF5b3V0UmVhZHkoKCkgPT4ge1xuICAgICAgICAgICAgbGV0IGZpbGUgPSB0aGlzLnBsdWdpbi5hcHAud29ya3NwYWNlLmdldEFjdGl2ZUZpbGUoKVxuICAgICAgICAgICAgdGhpcy5zdG9yZS51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICAgICAgc3RhdGUuZmlsZSA9IGZpbGUgPz8gc3RhdGUuZmlsZVxuICAgICAgICAgICAgICAgIHJldHVybiBzdGF0ZVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBnZXQgdGFzaygpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RhdGUudGFza1xuICAgIH1cblxuICAgIGdldCBmaWxlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5zdGF0ZS5maWxlXG4gICAgfVxuXG4gICAgcHVibGljIHRvZ2dsZVBpbm5lZCgpIHtcbiAgICAgICAgdGhpcy5zdG9yZS51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICBzdGF0ZS5waW5uZWQgPSAhc3RhdGUucGlubmVkXG4gICAgICAgICAgICByZXR1cm4gc3RhdGVcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwdWJsaWMgYXN5bmMgYWN0aXZlKHRhc2s6IFRhc2tJdGVtKSB7XG4gICAgICAgIGF3YWl0IHRoaXMuZW5zdXJlQmxvY2tJZCh0YXNrKVxuICAgICAgICB0aGlzLnN0b3JlLnVwZGF0ZSgoc3RhdGUpID0+IHtcbiAgICAgICAgICAgIHN0YXRlLnRhc2sgPSB0YXNrXG4gICAgICAgICAgICByZXR1cm4gc3RhdGVcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0VGFza05hbWUobmFtZTogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMuc3RvcmUudXBkYXRlKChzdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHN0YXRlLnRhc2spIHtcbiAgICAgICAgICAgICAgICBzdGF0ZS50YXNrLm5hbWUgPSBuYW1lXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gc3RhdGVcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwcml2YXRlIGFzeW5jIGVuc3VyZUJsb2NrSWQodGFzazogVGFza0l0ZW0pIHtcbiAgICAgICAgbGV0IGZpbGUgPSB0aGlzLnBsdWdpbi5hcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKHRhc2sucGF0aClcbiAgICAgICAgaWYgKGZpbGUgJiYgZmlsZSBpbnN0YW5jZW9mIFRGaWxlKSB7XG4gICAgICAgICAgICBjb25zdCBmID0gZmlsZSBhcyBURmlsZVxuICAgICAgICAgICAgaWYgKGYuZXh0ZW5zaW9uID09PSAnbWQnKSB7XG4gICAgICAgICAgICAgICAgbGV0IGNvbnRlbnQgPSBhd2FpdCB0aGlzLnBsdWdpbi5hcHAudmF1bHQucmVhZChmKVxuICAgICAgICAgICAgICAgIGxldCBsaW5lcyA9IGNvbnRlbnQuc3BsaXQoJ1xcbicpXG4gICAgICAgICAgICAgICAgaWYgKGxpbmVzLmxlbmd0aCA+IHRhc2subGluZSkge1xuICAgICAgICAgICAgICAgICAgICBsZXQgbGluZSA9IGxpbmVzW3Rhc2subGluZV1cbiAgICAgICAgICAgICAgICAgICAgaWYgKHRhc2suYmxvY2tMaW5rKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoIWxpbmUuZW5kc1dpdGgodGFzay5ibG9ja0xpbmspKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLy8gYmxvY2sgaWQgbWlzbWF0Y2g/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGluZXNbdGFzay5saW5lXSArPSBgJHt0YXNrLmJsb2NrTGlua31gXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLnZhdWx0Lm1vZGlmeShmLCBsaW5lcy5qb2luKCdcXG4nKSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm5cbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC8vIGdlbmVyYXRlIGJsb2NrIGlkXG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgYmxvY2tJZCA9IHRoaXMuY3JlYXRlQmxvY2tJZCgpXG4gICAgICAgICAgICAgICAgICAgICAgICB0YXNrLmJsb2NrTGluayA9IGJsb2NrSWRcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbmVzW3Rhc2subGluZV0gKz0gYCR7YmxvY2tJZH1gXG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLnBsdWdpbi5hcHAudmF1bHQubW9kaWZ5KGYsIGxpbmVzLmpvaW4oJ1xcbicpKVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBjcmVhdGVCbG9ja0lkKCkge1xuICAgICAgICByZXR1cm4gYCBeJHtNYXRoLnJhbmRvbSgpLnRvU3RyaW5nKDM2KS5zdWJzdHJpbmcoMiwgNil9YFxuICAgIH1cblxuICAgIHB1YmxpYyBjbGVhcigpIHtcbiAgICAgICAgdGhpcy5zdG9yZS51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICBzdGF0ZS50YXNrID0gdW5kZWZpbmVkXG4gICAgICAgICAgICByZXR1cm4gc3RhdGVcbiAgICAgICAgfSlcbiAgICB9XG5cbiAgICBwdWJsaWMgb3BlbkZpbGUoZXZlbnQ6IE1vdXNlRXZlbnQpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuZmlsZSkge1xuICAgICAgICAgICAgY29uc3QgbGVhZiA9IHRoaXMucGx1Z2luLmFwcC53b3Jrc3BhY2UuZ2V0TGVhZihcbiAgICAgICAgICAgICAgICBLZXltYXAuaXNNb2RFdmVudChldmVudCksXG4gICAgICAgICAgICApXG4gICAgICAgICAgICBsZWFmLm9wZW5GaWxlKHRoaXMuc3RhdGUuZmlsZSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHB1YmxpYyBvcGVuVGFzayA9IChldmVudDogTW91c2VFdmVudCwgdGFzazogVGFza0l0ZW0pID0+IHtcbiAgICAgICAgbGV0IGZpbGUgPSB0aGlzLnBsdWdpbi5hcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKHRhc2sucGF0aClcbiAgICAgICAgaWYgKGZpbGUgJiYgZmlsZSBpbnN0YW5jZW9mIFRGaWxlICYmIHRhc2subGluZSA+PSAwKSB7XG4gICAgICAgICAgICBjb25zdCBsZWFmID0gdGhpcy5wbHVnaW4uYXBwLndvcmtzcGFjZS5nZXRMZWFmKFxuICAgICAgICAgICAgICAgIEtleW1hcC5pc01vZEV2ZW50KGV2ZW50KSxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGxlYWYub3BlbkZpbGUoZmlsZSwgeyBlU3RhdGU6IHsgbGluZTogdGFzay5saW5lIH0gfSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGdldCBwaW5uZWQoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnN0YXRlLnBpbm5lZFxuICAgIH1cblxuICAgIHB1YmxpYyBmaW5pc2goKSB7fVxuXG4gICAgcHVibGljIGRlc3RvcnkoKSB7XG4gICAgICAgIGZvciAobGV0IHVuc3ViIG9mIHRoaXMudW5zdWJzY3JpYmVycykge1xuICAgICAgICAgICAgdW5zdWIoKVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHVibGljIHN5bmModGFzazogVGFza0l0ZW0pIHtcbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdGhpcy5zdGF0ZS50YXNrPy5ibG9ja0xpbmsgJiZcbiAgICAgICAgICAgIHRoaXMuc3RhdGUudGFzay5ibG9ja0xpbmsgPT09IHRhc2suYmxvY2tMaW5rXG4gICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5zdG9yZS51cGRhdGUoKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICAgICAgaWYgKHN0YXRlLnRhc2spIHtcbiAgICAgICAgICAgICAgICAgICAgbGV0IG5hbWUgPSBzdGF0ZS50YXNrLm5hbWVcbiAgICAgICAgICAgICAgICAgICAgc3RhdGUudGFzayA9IHsgLi4udGFzaywgbmFtZSB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJldHVybiBzdGF0ZVxuICAgICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHB1YmxpYyBhc3luYyB1cGRhdGVBY3R1YWwoKSB7XG4gICAgICAgIC8vIHVwZGF0ZSB0YXNrIGl0ZW1cbiAgICAgICAgaWYgKFxuICAgICAgICAgICAgdGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKS5lbmFibGVUYXNrVHJhY2tpbmcgJiZcbiAgICAgICAgICAgIHRoaXMudGFzayAmJlxuICAgICAgICAgICAgdGhpcy50YXNrLmJsb2NrTGlua1xuICAgICAgICApIHtcbiAgICAgICAgICAgIGxldCBmaWxlID0gdGhpcy5wbHVnaW4uYXBwLnZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChcbiAgICAgICAgICAgICAgICB0aGlzLnRhc2sucGF0aCxcbiAgICAgICAgICAgIClcbiAgICAgICAgICAgIGlmIChmaWxlICYmIGZpbGUgaW5zdGFuY2VvZiBURmlsZSkge1xuICAgICAgICAgICAgICAgIGxldCBmID0gZmlsZSBhcyBURmlsZVxuICAgICAgICAgICAgICAgIHRoaXMuc3RvcmUudXBkYXRlKChzdGF0ZSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGUudGFzaykge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHN0YXRlLnRhc2suYWN0dWFsID49IDApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS50YXNrLmFjdHVhbCArPSAxXG4gICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlLnRhc2suYWN0dWFsID0gMVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBzdGF0ZVxuICAgICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgICAgYXdhaXQgdGhpcy5pbmNyVGFza0FjdHVhbCh0aGlzLnRhc2suYmxvY2tMaW5rLCBmKVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBhc3luYyBpbmNyVGFza0FjdHVhbChibG9ja0xpbms6IHN0cmluZywgZmlsZTogVEZpbGUpIHtcbiAgICAgICAgY29uc3QgZm9ybWF0ID0gdGhpcy5wbHVnaW4uZ2V0U2V0dGluZ3MoKS50YXNrRm9ybWF0XG5cbiAgICAgICAgaWYgKGZpbGUuZXh0ZW5zaW9uICE9PSAnbWQnKSB7XG4gICAgICAgICAgICByZXR1cm5cbiAgICAgICAgfVxuXG4gICAgICAgIGxldCBtZXRhZGF0YSA9IHRoaXMucGx1Z2luLmFwcC5tZXRhZGF0YUNhY2hlLmdldEZpbGVDYWNoZShmaWxlKVxuICAgICAgICBsZXQgY29udGVudCA9IGF3YWl0IHRoaXMucGx1Z2luLmFwcC52YXVsdC5yZWFkKGZpbGUpXG5cbiAgICAgICAgaWYgKCFjb250ZW50IHx8ICFtZXRhZGF0YSkge1xuICAgICAgICAgICAgcmV0dXJuXG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBsaW5lcyA9IGNvbnRlbnQuc3BsaXQoJ1xcbicpXG5cbiAgICAgICAgZm9yIChsZXQgcmF3RWxlbWVudCBvZiBtZXRhZGF0YS5saXN0SXRlbXMgfHwgW10pIHtcbiAgICAgICAgICAgIGlmIChyYXdFbGVtZW50LnRhc2spIHtcbiAgICAgICAgICAgICAgICBsZXQgbGluZU5yID0gcmF3RWxlbWVudC5wb3NpdGlvbi5zdGFydC5saW5lXG4gICAgICAgICAgICAgICAgbGV0IGxpbmUgPSBsaW5lc1tsaW5lTnJdXG5cbiAgICAgICAgICAgICAgICBjb25zdCBjb21wb25lbnRzID0gZXh0cmFjdFRhc2tDb21wb25lbnRzKGxpbmUpXG5cbiAgICAgICAgICAgICAgICBpZiAoIWNvbXBvbmVudHMpIHtcbiAgICAgICAgICAgICAgICAgICAgY29udGludWVcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAoY29tcG9uZW50cy5ibG9ja0xpbmsgPT09IGJsb2NrTGluaykge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBtYXRjaCA9IGNvbXBvbmVudHMuYm9keS5tYXRjaChQT01PRE9ST19SRUdFWClcbiAgICAgICAgICAgICAgICAgICAgaWYgKG1hdGNoICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgcG9tb2Rvcm9zID0gbWF0Y2hbMV1cbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBbYWN0dWFsLCBleHBlY3RlZF0gPSBwb21vZG9yb3Muc3BsaXQoJy8nKVxuICAgICAgICAgICAgICAgICAgICAgICAgYWN0dWFsID0gYWN0dWFsIHx8ICcwJ1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHRleHQgPSBgXHVEODNDXHVERjQ1OjogJHtwYXJzZUludChhY3R1YWwpICsgMX1gXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoZXhwZWN0ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRleHQgKz0gYC8ke2V4cGVjdGVkLnRyaW0oKX1gXG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICBsaW5lID0gbGluZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5yZXBsYWNlKC9cdUQ4M0NcdURGNDU6OiAqKFxcZCogKlxcLz8gKlxcZCogKikvLCB0ZXh0KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC50cmltKClcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxldCBkZXRhaWwgPSBERVNFUklBTElaRVJTW2Zvcm1hdF0uZGVzZXJpYWxpemUoXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcG9uZW50cy5ib2R5LFxuICAgICAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICAgICAgbGluZSA9IGxpbmUucmVwbGFjZShcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZXRhaWwuZGVzY3JpcHRpb24sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYCR7ZGV0YWlsLmRlc2NyaXB0aW9ufSBbXHVEODNDXHVERjQ1OjogMV1gLFxuICAgICAgICAgICAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgbGluZXNbbGluZU5yXSA9IGxpbmVcblxuICAgICAgICAgICAgICAgICAgICBhd2FpdCB0aGlzLnBsdWdpbi5hcHAudmF1bHQubW9kaWZ5KGZpbGUsIGxpbmVzLmpvaW4oJ1xcbicpKVxuXG4gICAgICAgICAgICAgICAgICAgIHRoaXMucGx1Z2luLmFwcC5tZXRhZGF0YUNhY2hlLnRyaWdnZXIoXG4gICAgICAgICAgICAgICAgICAgICAgICAnY2hhbmdlZCcsXG4gICAgICAgICAgICAgICAgICAgICAgICBmaWxlLFxuICAgICAgICAgICAgICAgICAgICAgICAgY29udGVudCxcbiAgICAgICAgICAgICAgICAgICAgICAgIG1ldGFkYXRhLFxuICAgICAgICAgICAgICAgICAgICApXG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wbHVnaW4uYXBwLndvcmtzcGFjZVxuICAgICAgICAgICAgICAgICAgICAgICAgLmdldEFjdGl2ZVZpZXdPZlR5cGUoTWFya2Rvd25WaWV3KVxuICAgICAgICAgICAgICAgICAgICAgICAgPy5sb2FkKClcbiAgICAgICAgICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBRUEsV0FBTyxlQUFlLFNBQVMsY0FBYyxFQUFFLE9BQU8sS0FBSyxDQUFDO0FBRTVELFFBQUksV0FBVyxRQUFRLFVBQVU7QUFFakMsUUFBTSw0QkFBNEI7QUFDbEMsUUFBTSw2QkFBNkI7QUFDbkMsUUFBTSw4QkFBOEI7QUFDcEMsUUFBTSxnQ0FBZ0M7QUFDdEMsUUFBTSw2QkFBNkI7QUFFbkMsYUFBUywrQkFBK0IsYUFBYTtBQVpyRDtBQWNJLFlBQU0sZ0JBQWdCLE9BQU8sSUFBSSxRQUFRLFVBQVUsZ0JBQWdCO0FBQ25FLGFBQU8sbUJBQWlCLHlCQUFjLGFBQWQsbUJBQXlCLGlCQUF6QixtQkFBdUM7QUFBQSxJQUNuRTtBQUtBLGFBQVMsdUJBQXVCO0FBckJoQztBQXNCSSxVQUFJO0FBRUEsY0FBTSxFQUFFLGlCQUFpQixRQUFRLElBQUksT0FBTztBQUM1QyxZQUFJLCtCQUErQixPQUFPLEdBQUc7QUFDekMsZ0JBQU0sRUFBRSxRQUFBQSxTQUFRLFFBQUFDLFNBQVEsVUFBQUMsVUFBUyxNQUFJLG1CQUFRLFVBQVUsZ0JBQWdCLE1BQWxDLG1CQUFxQyxhQUFyQyxtQkFBK0MsVUFBUyxDQUFDO0FBQzlGLGlCQUFPO0FBQUEsWUFDSCxRQUFRRixXQUFVO0FBQUEsWUFDbEIsU0FBUUMsV0FBQSxnQkFBQUEsUUFBUSxXQUFVO0FBQUEsWUFDMUIsV0FBVUMsYUFBQSxnQkFBQUEsVUFBVSxXQUFVO0FBQUEsVUFDbEM7QUFBQSxRQUNKO0FBQ0EsY0FBTSxFQUFFLFFBQVEsUUFBUSxTQUFTLE1BQUksMkJBQWdCLGNBQWMsYUFBYSxNQUEzQyxtQkFBOEMsYUFBOUMsbUJBQXdELFlBQVcsQ0FBQztBQUN6RyxlQUFPO0FBQUEsVUFDSCxRQUFRLFVBQVU7QUFBQSxVQUNsQixTQUFRLGlDQUFRLFdBQVU7QUFBQSxVQUMxQixXQUFVLHFDQUFVLFdBQVU7QUFBQSxRQUNsQztBQUFBLE1BQ0osU0FDTyxLQUFQO0FBQ0ksZ0JBQVEsS0FBSyx3Q0FBd0MsR0FBRztBQUFBLE1BQzVEO0FBQUEsSUFDSjtBQUtBLGFBQVMsd0JBQXdCO0FBaERqQztBQWlESSxVQUFJO0FBRUEsY0FBTSxnQkFBZ0IsT0FBTyxJQUFJO0FBQ2pDLGNBQU0sb0JBQW1CLG1CQUFjLFVBQVUsVUFBVSxNQUFsQyxtQkFBcUM7QUFDOUQsY0FBTSx5QkFBd0IseUJBQWMsVUFBVSxnQkFBZ0IsTUFBeEMsbUJBQTJDLGFBQTNDLG1CQUFxRDtBQUNuRixZQUFJLCtCQUErQixRQUFRLEdBQUc7QUFDMUMsaUJBQU87QUFBQSxZQUNILFFBQVEsc0JBQXNCLFVBQVU7QUFBQSxZQUN4QyxVQUFRLDJCQUFzQixXQUF0QixtQkFBOEIsV0FBVTtBQUFBLFlBQ2hELFlBQVUsMkJBQXNCLGFBQXRCLG1CQUFnQyxXQUFVO0FBQUEsVUFDeEQ7QUFBQSxRQUNKO0FBQ0EsY0FBTUMsWUFBVyxvQkFBb0IsQ0FBQztBQUN0QyxlQUFPO0FBQUEsVUFDSCxRQUFRQSxVQUFTLG9CQUFvQjtBQUFBLFVBQ3JDLFVBQVEsS0FBQUEsVUFBUyxxQkFBVCxtQkFBMkIsV0FBVTtBQUFBLFVBQzdDLFlBQVUsS0FBQUEsVUFBUyx1QkFBVCxtQkFBNkIsV0FBVTtBQUFBLFFBQ3JEO0FBQUEsTUFDSixTQUNPLEtBQVA7QUFDSSxnQkFBUSxLQUFLLHlDQUF5QyxHQUFHO0FBQUEsTUFDN0Q7QUFBQSxJQUNKO0FBS0EsYUFBUyx5QkFBeUI7QUE1RWxDO0FBOEVJLFlBQU0sZ0JBQWdCLE9BQU8sSUFBSTtBQUNqQyxVQUFJO0FBQ0EsY0FBTUEsWUFBWSwrQkFBK0IsU0FBUyxPQUN0RCx5QkFBYyxVQUFVLGdCQUFnQixNQUF4QyxtQkFBMkMsYUFBM0MsbUJBQXFELFlBQ3JELENBQUM7QUFDTCxlQUFPO0FBQUEsVUFDSCxRQUFRQSxVQUFTLFVBQVU7QUFBQSxVQUMzQixVQUFRLEtBQUFBLFVBQVMsV0FBVCxtQkFBaUIsV0FBVTtBQUFBLFVBQ25DLFlBQVUsS0FBQUEsVUFBUyxhQUFULG1CQUFtQixXQUFVO0FBQUEsUUFDM0M7QUFBQSxNQUNKLFNBQ08sS0FBUDtBQUNJLGdCQUFRLEtBQUssMENBQTBDLEdBQUc7QUFBQSxNQUM5RDtBQUFBLElBQ0o7QUFLQSxhQUFTLDJCQUEyQjtBQWpHcEM7QUFtR0ksWUFBTSxnQkFBZ0IsT0FBTyxJQUFJO0FBQ2pDLFVBQUk7QUFDQSxjQUFNQSxZQUFZLCtCQUErQixXQUFXLE9BQ3hELHlCQUFjLFVBQVUsZ0JBQWdCLE1BQXhDLG1CQUEyQyxhQUEzQyxtQkFBcUQsY0FDckQsQ0FBQztBQUNMLGVBQU87QUFBQSxVQUNILFFBQVFBLFVBQVMsVUFBVTtBQUFBLFVBQzNCLFVBQVEsS0FBQUEsVUFBUyxXQUFULG1CQUFpQixXQUFVO0FBQUEsVUFDbkMsWUFBVSxLQUFBQSxVQUFTLGFBQVQsbUJBQW1CLFdBQVU7QUFBQSxRQUMzQztBQUFBLE1BQ0osU0FDTyxLQUFQO0FBQ0ksZ0JBQVEsS0FBSyw0Q0FBNEMsR0FBRztBQUFBLE1BQ2hFO0FBQUEsSUFDSjtBQUtBLGFBQVMsd0JBQXdCO0FBdEhqQztBQXdISSxZQUFNLGdCQUFnQixPQUFPLElBQUk7QUFDakMsVUFBSTtBQUNBLGNBQU1BLFlBQVksK0JBQStCLFFBQVEsT0FDckQseUJBQWMsVUFBVSxnQkFBZ0IsTUFBeEMsbUJBQTJDLGFBQTNDLG1CQUFxRCxXQUNyRCxDQUFDO0FBQ0wsZUFBTztBQUFBLFVBQ0gsUUFBUUEsVUFBUyxVQUFVO0FBQUEsVUFDM0IsVUFBUSxLQUFBQSxVQUFTLFdBQVQsbUJBQWlCLFdBQVU7QUFBQSxVQUNuQyxZQUFVLEtBQUFBLFVBQVMsYUFBVCxtQkFBbUIsV0FBVTtBQUFBLFFBQzNDO0FBQUEsTUFDSixTQUNPLEtBQVA7QUFDSSxnQkFBUSxLQUFLLHlDQUF5QyxHQUFHO0FBQUEsTUFDN0Q7QUFBQSxJQUNKO0FBR0EsYUFBU0MsU0FBUSxjQUFjO0FBRTNCLFVBQUksUUFBUSxDQUFDO0FBQ2IsZUFBUyxJQUFJLEdBQUcsSUFBSSxhQUFhLFFBQVEsSUFBSSxHQUFHLEtBQUs7QUFDakQsZ0JBQVEsTUFBTSxPQUFPLGFBQWEsQ0FBQyxFQUFFLE1BQU0sR0FBRyxDQUFDO0FBQUEsTUFDbkQ7QUFFQSxZQUFNLFdBQVcsQ0FBQztBQUNsQixlQUFTLElBQUksR0FBRyxJQUFJLE1BQU0sUUFBUSxJQUFJLEdBQUcsS0FBSztBQUMxQyxjQUFNLE9BQU8sTUFBTSxDQUFDO0FBR3BCLFlBQUksQ0FBQyxRQUFRLFNBQVM7QUFDbEI7QUFBQTtBQUdBLG1CQUFTLEtBQUssSUFBSTtBQUFBLE1BQzFCO0FBRUEsVUFBSSxNQUFNLENBQUMsTUFBTTtBQUNiLGlCQUFTLFFBQVEsRUFBRTtBQUV2QixhQUFPLFNBQVMsS0FBSyxHQUFHO0FBQUEsSUFDNUI7QUFDQSxhQUFTLFNBQVMsVUFBVTtBQUN4QixVQUFJLE9BQU8sU0FBUyxVQUFVLFNBQVMsWUFBWSxHQUFHLElBQUksQ0FBQztBQUMzRCxVQUFJLEtBQUssWUFBWSxHQUFHLEtBQUs7QUFDekIsZUFBTyxLQUFLLFVBQVUsR0FBRyxLQUFLLFlBQVksR0FBRyxDQUFDO0FBQ2xELGFBQU87QUFBQSxJQUNYO0FBQ0EsbUJBQWUsbUJBQW1CLE1BQU07QUFDcEMsWUFBTSxPQUFPLEtBQUssUUFBUSxPQUFPLEdBQUcsRUFBRSxNQUFNLEdBQUc7QUFDL0MsV0FBSyxJQUFJO0FBQ1QsVUFBSSxLQUFLLFFBQVE7QUFDYixjQUFNLE1BQU1BLE1BQUssR0FBRyxJQUFJO0FBQ3hCLFlBQUksQ0FBQyxPQUFPLElBQUksTUFBTSxzQkFBc0IsR0FBRyxHQUFHO0FBQzlDLGdCQUFNLE9BQU8sSUFBSSxNQUFNLGFBQWEsR0FBRztBQUFBLFFBQzNDO0FBQUEsTUFDSjtBQUFBLElBQ0o7QUFDQSxtQkFBZSxZQUFZLFdBQVcsVUFBVTtBQUM1QyxVQUFJLENBQUMsU0FBUyxTQUFTLEtBQUssR0FBRztBQUMzQixvQkFBWTtBQUFBLE1BQ2hCO0FBQ0EsWUFBTSxPQUFPLFNBQVMsY0FBY0EsTUFBSyxXQUFXLFFBQVEsQ0FBQztBQUM3RCxZQUFNLG1CQUFtQixJQUFJO0FBQzdCLGFBQU87QUFBQSxJQUNYO0FBQ0EsbUJBQWUsZ0JBQWdCLFVBQVU7QUFDckMsWUFBTSxFQUFFLGVBQWUsTUFBTSxJQUFJLE9BQU87QUFDeEMsWUFBTSxlQUFlLFNBQVMsY0FBYyxRQUFRO0FBQ3BELFVBQUksaUJBQWlCLEtBQUs7QUFDdEIsZUFBTyxRQUFRLFFBQVEsQ0FBQyxJQUFJLElBQUksQ0FBQztBQUFBLE1BQ3JDO0FBQ0EsVUFBSTtBQUNBLGNBQU0sZUFBZSxjQUFjLHFCQUFxQixjQUFjLEVBQUU7QUFDeEUsY0FBTSxXQUFXLE1BQU0sTUFBTSxXQUFXLFlBQVk7QUFFcEQsY0FBTSxZQUFZLE9BQU8sSUFBSSxZQUFZLEtBQUssWUFBWTtBQUMxRCxlQUFPLENBQUMsVUFBVSxTQUFTO0FBQUEsTUFDL0IsU0FDTyxLQUFQO0FBQ0ksZ0JBQVEsTUFBTSwyQ0FBMkMsaUJBQWlCLEdBQUc7QUFDN0UsWUFBSSxTQUFTLE9BQU8sd0NBQXdDO0FBQzVELGVBQU8sQ0FBQyxJQUFJLElBQUk7QUFBQSxNQUNwQjtBQUFBLElBQ0o7QUFNQSxhQUFTLFdBQVcsTUFBTSxjQUFjLE9BQU87QUFDM0MsWUFBTSxLQUFLLEtBQUssTUFBTSxFQUFFLFFBQVEsV0FBVyxFQUFFLE9BQU87QUFDcEQsYUFBTyxHQUFHLGVBQWU7QUFBQSxJQUM3QjtBQUNBLGFBQVMsd0JBQXdCLFFBQVE7QUFDckMsYUFBTyxPQUFPLFFBQVEsZUFBZSxFQUFFO0FBQUEsSUFDM0M7QUFNQSxhQUFTLGtCQUFrQixRQUFRLGFBQWE7QUFDNUMsVUFBSSxnQkFBZ0IsUUFBUTtBQUN4QixjQUFNLGNBQWMsd0JBQXdCLE1BQU07QUFDbEQsZUFBUSxVQUFVLEtBQUssV0FBVyxNQUM3QixTQUFTLEtBQUssV0FBVyxLQUFLLFNBQVMsS0FBSyxXQUFXO0FBQUEsTUFDaEU7QUFDQSxhQUFPO0FBQUEsSUFDWDtBQUNBLGFBQVMsZ0JBQWdCLE1BQU0sYUFBYTtBQUN4QyxhQUFPLG9CQUFvQixLQUFLLFVBQVUsV0FBVztBQUFBLElBQ3pEO0FBQ0EsYUFBUyxnQkFBZ0IsTUFBTSxhQUFhO0FBQ3hDLGFBQU8sb0JBQW9CLFNBQVMsSUFBSSxHQUFHLFdBQVc7QUFBQSxJQUMxRDtBQUNBLGFBQVMsb0JBQW9CLFVBQVUsYUFBYTtBQUNoRCxZQUFNLGNBQWM7QUFBQSxRQUNoQixLQUFLO0FBQUEsUUFDTCxNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxNQUFNO0FBQUEsTUFDVjtBQUNBLFlBQU0sU0FBUyxZQUFZLFdBQVcsRUFBRSxFQUFFLE9BQU8sTUFBTSxHQUFHLEVBQUUsSUFBSTtBQUNoRSxZQUFNLFdBQVcsT0FBTyxPQUFPLFVBQVUsUUFBUSxJQUFJO0FBQ3JELFVBQUksQ0FBQyxTQUFTLFFBQVEsR0FBRztBQUNyQixlQUFPO0FBQUEsTUFDWDtBQUNBLFVBQUksa0JBQWtCLFFBQVEsV0FBVyxHQUFHO0FBQ3hDLFlBQUksZ0JBQWdCLFFBQVE7QUFDeEIsZ0JBQU0sY0FBYyx3QkFBd0IsTUFBTTtBQUNsRCxjQUFJLFVBQVUsS0FBSyxXQUFXLEdBQUc7QUFDN0IsbUJBQU8sT0FBTztBQUFBLGNBQU87QUFBQTtBQUFBLGNBRXJCLE9BQU8sUUFBUSxXQUFXLEVBQUUsRUFBRSxRQUFRLFdBQVcsRUFBRTtBQUFBLGNBQUc7QUFBQSxZQUFLO0FBQUEsVUFDL0Q7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUNBLGFBQU87QUFBQSxJQUNYO0FBRUEsUUFBTSwrQkFBTixjQUEyQyxNQUFNO0FBQUEsSUFDakQ7QUFRQSxtQkFBZUMsaUJBQWdCLE1BQU07QUFDakMsWUFBTSxNQUFNLE9BQU87QUFDbkIsWUFBTSxFQUFFLE1BQU0sSUFBSTtBQUNsQixZQUFNQyxVQUFTLE9BQU87QUFDdEIsWUFBTSxFQUFFLFVBQVUsUUFBUSxPQUFPLElBQUkscUJBQXFCO0FBQzFELFlBQU0sQ0FBQyxrQkFBa0IsU0FBUyxJQUFJLE1BQU0sZ0JBQWdCLFFBQVE7QUFDcEUsWUFBTSxXQUFXLEtBQUssT0FBTyxNQUFNO0FBQ25DLFlBQU0saUJBQWlCLE1BQU0sWUFBWSxRQUFRLFFBQVE7QUFDekQsVUFBSTtBQUNBLGNBQU0sY0FBYyxNQUFNLE1BQU0sT0FBTyxnQkFBZ0IsaUJBQ2xELFFBQVEsb0JBQW9CLFFBQVEsRUFDcEMsUUFBUSxvQkFBb0JBLFFBQU8sRUFBRSxPQUFPLE9BQU8sQ0FBQyxFQUNwRCxRQUFRLHFCQUFxQixRQUFRLEVBQ3JDLFFBQVEsNERBQTRELENBQUMsR0FBRyxhQUFhLE1BQU0sV0FBVyxNQUFNLGlCQUFpQjtBQUM5SCxnQkFBTUMsT0FBTUQsUUFBTztBQUNuQixnQkFBTSxjQUFjLEtBQUssTUFBTSxFQUFFLElBQUk7QUFBQSxZQUNqQyxNQUFNQyxLQUFJLElBQUksTUFBTTtBQUFBLFlBQ3BCLFFBQVFBLEtBQUksSUFBSSxRQUFRO0FBQUEsWUFDeEIsUUFBUUEsS0FBSSxJQUFJLFFBQVE7QUFBQSxVQUM1QixDQUFDO0FBQ0QsY0FBSSxNQUFNO0FBQ04sd0JBQVksSUFBSSxTQUFTLFdBQVcsRUFBRSxHQUFHLElBQUk7QUFBQSxVQUNqRDtBQUNBLGNBQUksY0FBYztBQUNkLG1CQUFPLFlBQVksT0FBTyxhQUFhLFVBQVUsQ0FBQyxFQUFFLEtBQUssQ0FBQztBQUFBLFVBQzlEO0FBQ0EsaUJBQU8sWUFBWSxPQUFPLE1BQU07QUFBQSxRQUNwQyxDQUFDLEVBQ0ksUUFBUSx5QkFBeUIsS0FBSyxNQUFNLEVBQUUsU0FBUyxHQUFHLEtBQUssRUFBRSxPQUFPLE1BQU0sQ0FBQyxFQUMvRSxRQUFRLHdCQUF3QixLQUFLLE1BQU0sRUFBRSxJQUFJLEdBQUcsR0FBRyxFQUFFLE9BQU8sTUFBTSxDQUFDLENBQUM7QUFFN0UsWUFBSSxZQUFZLEtBQUssYUFBYSxTQUFTO0FBQzNDLGVBQU87QUFBQSxNQUNYLFNBQ08sS0FBUDtBQUNJLGdCQUFRLE1BQU0sMkJBQTJCLG1CQUFtQixHQUFHO0FBQy9ELFlBQUksU0FBUyxPQUFPLDRCQUE0QjtBQUFBLE1BQ3BEO0FBQUEsSUFDSjtBQUNBLGFBQVNDLGNBQWEsTUFBTSxZQUFZO0FBclR4QztBQXNUSSxjQUFPLGdCQUFXLFdBQVcsTUFBTSxLQUFLLENBQUMsTUFBbEMsWUFBdUM7QUFBQSxJQUNsRDtBQUNBLGFBQVNDLG9CQUFtQjtBQUl4QixZQUFNLEVBQUUsTUFBTSxJQUFJLE9BQU87QUFDekIsWUFBTSxFQUFFLE9BQU8sSUFBSSxxQkFBcUI7QUFDeEMsWUFBTSxtQkFBbUIsTUFBTSxzQkFBc0IsU0FBUyxjQUFjLE1BQU0sQ0FBQztBQUNuRixVQUFJLENBQUMsa0JBQWtCO0FBQ25CLGNBQU0sSUFBSSw2QkFBNkIsbUNBQW1DO0FBQUEsTUFDOUU7QUFDQSxZQUFNLGFBQWEsQ0FBQztBQUNwQixlQUFTLE1BQU0sZ0JBQWdCLGtCQUFrQixDQUFDLFNBQVM7QUFDdkQsWUFBSSxnQkFBZ0IsU0FBUyxPQUFPO0FBQ2hDLGdCQUFNLE9BQU8sZ0JBQWdCLE1BQU0sS0FBSztBQUN4QyxjQUFJLE1BQU07QUFDTixrQkFBTSxhQUFhLFdBQVcsTUFBTSxLQUFLO0FBQ3pDLHVCQUFXLFVBQVUsSUFBSTtBQUFBLFVBQzdCO0FBQUEsUUFDSjtBQUFBLE1BQ0osQ0FBQztBQUNELGFBQU87QUFBQSxJQUNYO0FBRUEsUUFBTSxnQ0FBTixjQUE0QyxNQUFNO0FBQUEsSUFDbEQ7QUFDQSxhQUFTLGdCQUFnQjtBQUNyQixZQUFNLEVBQUUsUUFBQUgsUUFBTyxJQUFJO0FBRW5CLFVBQUksWUFBWUEsUUFBTyxXQUFXLEVBQUUsTUFBTTtBQUMxQyxZQUFNLGFBQWE7QUFBQSxRQUNmO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDSjtBQUNBLGFBQU8sV0FBVztBQUNkLG1CQUFXLEtBQUssV0FBVyxNQUFNLENBQUM7QUFDbEM7QUFBQSxNQUNKO0FBQ0EsYUFBTztBQUFBLElBQ1g7QUFDQSxhQUFTLDJCQUEyQixlQUFlO0FBQy9DLGFBQU8sY0FBYyxFQUFFLFFBQVEsY0FBYyxZQUFZLENBQUM7QUFBQSxJQUM5RDtBQUNBLG1CQUFlSSxrQkFBaUIsTUFBTTtBQUNsQyxZQUFNLEVBQUUsTUFBTSxJQUFJLE9BQU87QUFDekIsWUFBTSxFQUFFLFVBQVUsUUFBUSxPQUFPLElBQUksc0JBQXNCO0FBQzNELFlBQU0sQ0FBQyxrQkFBa0IsU0FBUyxJQUFJLE1BQU0sZ0JBQWdCLFFBQVE7QUFDcEUsWUFBTSxXQUFXLEtBQUssT0FBTyxNQUFNO0FBQ25DLFlBQU0saUJBQWlCLE1BQU0sWUFBWSxRQUFRLFFBQVE7QUFDekQsVUFBSTtBQUNBLGNBQU0sY0FBYyxNQUFNLE1BQU0sT0FBTyxnQkFBZ0IsaUJBQ2xELFFBQVEsNERBQTRELENBQUMsR0FBRyxhQUFhLE1BQU0sV0FBVyxNQUFNLGlCQUFpQjtBQUM5SCxnQkFBTUgsT0FBTSxPQUFPLE9BQU87QUFDMUIsZ0JBQU0sY0FBYyxLQUFLLE1BQU0sRUFBRSxJQUFJO0FBQUEsWUFDakMsTUFBTUEsS0FBSSxJQUFJLE1BQU07QUFBQSxZQUNwQixRQUFRQSxLQUFJLElBQUksUUFBUTtBQUFBLFlBQ3hCLFFBQVFBLEtBQUksSUFBSSxRQUFRO0FBQUEsVUFDNUIsQ0FBQztBQUNELGNBQUksTUFBTTtBQUNOLHdCQUFZLElBQUksU0FBUyxXQUFXLEVBQUUsR0FBRyxJQUFJO0FBQUEsVUFDakQ7QUFDQSxjQUFJLGNBQWM7QUFDZCxtQkFBTyxZQUFZLE9BQU8sYUFBYSxVQUFVLENBQUMsRUFBRSxLQUFLLENBQUM7QUFBQSxVQUM5RDtBQUNBLGlCQUFPLFlBQVksT0FBTyxNQUFNO0FBQUEsUUFDcEMsQ0FBQyxFQUNJLFFBQVEscUJBQXFCLFFBQVEsRUFDckMsUUFBUSxvQkFBb0IsT0FBTyxPQUFPLEVBQUUsT0FBTyxPQUFPLENBQUMsRUFDM0QsUUFBUSxnRkFBZ0YsQ0FBQyxHQUFHLFdBQVcsaUJBQWlCO0FBQ3pILGdCQUFNLE1BQU0sMkJBQTJCLFNBQVM7QUFDaEQsaUJBQU8sS0FBSyxRQUFRLEdBQUcsRUFBRSxPQUFPLGFBQWEsS0FBSyxDQUFDO0FBQUEsUUFDdkQsQ0FBQyxDQUFDO0FBRUYsZUFBTyxJQUFJLFlBQVksS0FBSyxhQUFhLFNBQVM7QUFDbEQsZUFBTztBQUFBLE1BQ1gsU0FDTyxLQUFQO0FBQ0ksZ0JBQVEsTUFBTSwyQkFBMkIsbUJBQW1CLEdBQUc7QUFDL0QsWUFBSSxTQUFTLE9BQU8sNEJBQTRCO0FBQUEsTUFDcEQ7QUFBQSxJQUNKO0FBQ0EsYUFBU0ksZUFBYyxNQUFNLGFBQWE7QUE3WTFDO0FBOFlJLGNBQU8saUJBQVksV0FBVyxNQUFNLE1BQU0sQ0FBQyxNQUFwQyxZQUF5QztBQUFBLElBQ3BEO0FBQ0EsYUFBU0MscUJBQW9CO0FBQ3pCLFlBQU0sY0FBYyxDQUFDO0FBQ3JCLFVBQUksQ0FBQ0MsK0JBQThCLEdBQUc7QUFDbEMsZUFBTztBQUFBLE1BQ1g7QUFDQSxZQUFNLEVBQUUsTUFBTSxJQUFJLE9BQU87QUFDekIsWUFBTSxFQUFFLE9BQU8sSUFBSSxzQkFBc0I7QUFDekMsWUFBTSxvQkFBb0IsTUFBTSxzQkFBc0IsU0FBUyxjQUFjLE1BQU0sQ0FBQztBQUNwRixVQUFJLENBQUMsbUJBQW1CO0FBQ3BCLGNBQU0sSUFBSSw4QkFBOEIsb0NBQW9DO0FBQUEsTUFDaEY7QUFDQSxlQUFTLE1BQU0sZ0JBQWdCLG1CQUFtQixDQUFDLFNBQVM7QUFDeEQsWUFBSSxnQkFBZ0IsU0FBUyxPQUFPO0FBQ2hDLGdCQUFNLE9BQU8sZ0JBQWdCLE1BQU0sTUFBTTtBQUN6QyxjQUFJLE1BQU07QUFDTixrQkFBTSxhQUFhLFdBQVcsTUFBTSxNQUFNO0FBQzFDLHdCQUFZLFVBQVUsSUFBSTtBQUFBLFVBQzlCO0FBQUEsUUFDSjtBQUFBLE1BQ0osQ0FBQztBQUNELGFBQU87QUFBQSxJQUNYO0FBRUEsUUFBTSxpQ0FBTixjQUE2QyxNQUFNO0FBQUEsSUFDbkQ7QUFRQSxtQkFBZSxrQkFBa0IsTUFBTTtBQUNuQyxZQUFNLEVBQUUsTUFBTSxJQUFJLE9BQU87QUFDekIsWUFBTSxFQUFFLFVBQVUsUUFBUSxPQUFPLElBQUksdUJBQXVCO0FBQzVELFlBQU0sQ0FBQyxrQkFBa0IsU0FBUyxJQUFJLE1BQU0sZ0JBQWdCLFFBQVE7QUFDcEUsWUFBTSxXQUFXLEtBQUssT0FBTyxNQUFNO0FBQ25DLFlBQU0saUJBQWlCLE1BQU0sWUFBWSxRQUFRLFFBQVE7QUFDekQsVUFBSTtBQUNBLGNBQU0sY0FBYyxNQUFNLE1BQU0sT0FBTyxnQkFBZ0IsaUJBQ2xELFFBQVEsNERBQTRELENBQUMsR0FBRyxhQUFhLE1BQU0sV0FBVyxNQUFNLGlCQUFpQjtBQUM5SCxnQkFBTU4sT0FBTSxPQUFPLE9BQU87QUFDMUIsZ0JBQU0sY0FBYyxLQUFLLE1BQU0sRUFBRSxJQUFJO0FBQUEsWUFDakMsTUFBTUEsS0FBSSxJQUFJLE1BQU07QUFBQSxZQUNwQixRQUFRQSxLQUFJLElBQUksUUFBUTtBQUFBLFlBQ3hCLFFBQVFBLEtBQUksSUFBSSxRQUFRO0FBQUEsVUFDNUIsQ0FBQztBQUNELGNBQUksTUFBTTtBQUNOLHdCQUFZLElBQUksU0FBUyxXQUFXLEVBQUUsR0FBRyxJQUFJO0FBQUEsVUFDakQ7QUFDQSxjQUFJLGNBQWM7QUFDZCxtQkFBTyxZQUFZLE9BQU8sYUFBYSxVQUFVLENBQUMsRUFBRSxLQUFLLENBQUM7QUFBQSxVQUM5RDtBQUNBLGlCQUFPLFlBQVksT0FBTyxNQUFNO0FBQUEsUUFDcEMsQ0FBQyxFQUNJLFFBQVEsb0JBQW9CLFFBQVEsRUFDcEMsUUFBUSxvQkFBb0IsT0FBTyxPQUFPLEVBQUUsT0FBTyxPQUFPLENBQUMsRUFDM0QsUUFBUSxxQkFBcUIsUUFBUSxDQUFDO0FBRTNDLGVBQU8sSUFBSSxZQUFZLEtBQUssYUFBYSxTQUFTO0FBQ2xELGVBQU87QUFBQSxNQUNYLFNBQ08sS0FBUDtBQUNJLGdCQUFRLE1BQU0sMkJBQTJCLG1CQUFtQixHQUFHO0FBQy9ELFlBQUksU0FBUyxPQUFPLDRCQUE0QjtBQUFBLE1BQ3BEO0FBQUEsSUFDSjtBQUNBLGFBQVMsZUFBZSxNQUFNLGNBQWM7QUFuZDVDO0FBb2RJLGNBQU8sa0JBQWEsV0FBVyxNQUFNLE9BQU8sQ0FBQyxNQUF0QyxZQUEyQztBQUFBLElBQ3REO0FBQ0EsYUFBUyxxQkFBcUI7QUFDMUIsWUFBTSxlQUFlLENBQUM7QUFDdEIsVUFBSSxDQUFDLCtCQUErQixHQUFHO0FBQ25DLGVBQU87QUFBQSxNQUNYO0FBQ0EsWUFBTSxFQUFFLE1BQU0sSUFBSSxPQUFPO0FBQ3pCLFlBQU0sRUFBRSxPQUFPLElBQUksdUJBQXVCO0FBQzFDLFlBQU0scUJBQXFCLE1BQU0sc0JBQXNCLFNBQVMsY0FBYyxNQUFNLENBQUM7QUFDckYsVUFBSSxDQUFDLG9CQUFvQjtBQUNyQixjQUFNLElBQUksK0JBQStCLHFDQUFxQztBQUFBLE1BQ2xGO0FBQ0EsZUFBUyxNQUFNLGdCQUFnQixvQkFBb0IsQ0FBQyxTQUFTO0FBQ3pELFlBQUksZ0JBQWdCLFNBQVMsT0FBTztBQUNoQyxnQkFBTSxPQUFPLGdCQUFnQixNQUFNLE9BQU87QUFDMUMsY0FBSSxNQUFNO0FBQ04sa0JBQU0sYUFBYSxXQUFXLE1BQU0sT0FBTztBQUMzQyx5QkFBYSxVQUFVLElBQUk7QUFBQSxVQUMvQjtBQUFBLFFBQ0o7QUFBQSxNQUNKLENBQUM7QUFDRCxhQUFPO0FBQUEsSUFDWDtBQUVBLFFBQU0sbUNBQU4sY0FBK0MsTUFBTTtBQUFBLElBQ3JEO0FBUUEsbUJBQWUsb0JBQW9CLE1BQU07QUFDckMsWUFBTSxFQUFFLE1BQU0sSUFBSSxPQUFPO0FBQ3pCLFlBQU0sRUFBRSxVQUFVLFFBQVEsT0FBTyxJQUFJLHlCQUF5QjtBQUM5RCxZQUFNLENBQUMsa0JBQWtCLFNBQVMsSUFBSSxNQUFNLGdCQUFnQixRQUFRO0FBQ3BFLFlBQU0sV0FBVyxLQUFLLE9BQU8sTUFBTTtBQUNuQyxZQUFNLGlCQUFpQixNQUFNLFlBQVksUUFBUSxRQUFRO0FBQ3pELFVBQUk7QUFDQSxjQUFNLGNBQWMsTUFBTSxNQUFNLE9BQU8sZ0JBQWdCLGlCQUNsRCxRQUFRLDREQUE0RCxDQUFDLEdBQUcsYUFBYSxNQUFNLFdBQVcsTUFBTSxpQkFBaUI7QUFDOUgsZ0JBQU1BLE9BQU0sT0FBTyxPQUFPO0FBQzFCLGdCQUFNLGNBQWMsS0FBSyxNQUFNLEVBQUUsSUFBSTtBQUFBLFlBQ2pDLE1BQU1BLEtBQUksSUFBSSxNQUFNO0FBQUEsWUFDcEIsUUFBUUEsS0FBSSxJQUFJLFFBQVE7QUFBQSxZQUN4QixRQUFRQSxLQUFJLElBQUksUUFBUTtBQUFBLFVBQzVCLENBQUM7QUFDRCxjQUFJLE1BQU07QUFDTix3QkFBWSxJQUFJLFNBQVMsV0FBVyxFQUFFLEdBQUcsSUFBSTtBQUFBLFVBQ2pEO0FBQ0EsY0FBSSxjQUFjO0FBQ2QsbUJBQU8sWUFBWSxPQUFPLGFBQWEsVUFBVSxDQUFDLEVBQUUsS0FBSyxDQUFDO0FBQUEsVUFDOUQ7QUFDQSxpQkFBTyxZQUFZLE9BQU8sTUFBTTtBQUFBLFFBQ3BDLENBQUMsRUFDSSxRQUFRLG9CQUFvQixRQUFRLEVBQ3BDLFFBQVEsb0JBQW9CLE9BQU8sT0FBTyxFQUFFLE9BQU8sT0FBTyxDQUFDLEVBQzNELFFBQVEscUJBQXFCLFFBQVEsQ0FBQztBQUUzQyxlQUFPLElBQUksWUFBWSxLQUFLLGFBQWEsU0FBUztBQUNsRCxlQUFPO0FBQUEsTUFDWCxTQUNPLEtBQVA7QUFDSSxnQkFBUSxNQUFNLDJCQUEyQixtQkFBbUIsR0FBRztBQUMvRCxZQUFJLFNBQVMsT0FBTyw0QkFBNEI7QUFBQSxNQUNwRDtBQUFBLElBQ0o7QUFDQSxhQUFTLGlCQUFpQixNQUFNLFdBQVc7QUF6aEIzQztBQTBoQkksY0FBTyxlQUFVLFdBQVcsTUFBTSxTQUFTLENBQUMsTUFBckMsWUFBMEM7QUFBQSxJQUNyRDtBQUNBLGFBQVMsdUJBQXVCO0FBQzVCLFlBQU0sWUFBWSxDQUFDO0FBQ25CLFVBQUksQ0FBQyxpQ0FBaUMsR0FBRztBQUNyQyxlQUFPO0FBQUEsTUFDWDtBQUNBLFlBQU0sRUFBRSxNQUFNLElBQUksT0FBTztBQUN6QixZQUFNLEVBQUUsT0FBTyxJQUFJLHlCQUF5QjtBQUM1QyxZQUFNLGtCQUFrQixNQUFNLHNCQUFzQixTQUFTLGNBQWMsTUFBTSxDQUFDO0FBQ2xGLFVBQUksQ0FBQyxpQkFBaUI7QUFDbEIsY0FBTSxJQUFJLGlDQUFpQyx1Q0FBdUM7QUFBQSxNQUN0RjtBQUNBLGVBQVMsTUFBTSxnQkFBZ0IsaUJBQWlCLENBQUMsU0FBUztBQUN0RCxZQUFJLGdCQUFnQixTQUFTLE9BQU87QUFDaEMsZ0JBQU0sT0FBTyxnQkFBZ0IsTUFBTSxTQUFTO0FBQzVDLGNBQUksTUFBTTtBQUNOLGtCQUFNLGFBQWEsV0FBVyxNQUFNLFNBQVM7QUFDN0Msc0JBQVUsVUFBVSxJQUFJO0FBQUEsVUFDNUI7QUFBQSxRQUNKO0FBQUEsTUFDSixDQUFDO0FBQ0QsYUFBTztBQUFBLElBQ1g7QUFFQSxRQUFNLGdDQUFOLGNBQTRDLE1BQU07QUFBQSxJQUNsRDtBQVFBLG1CQUFlLGlCQUFpQixNQUFNO0FBQ2xDLFlBQU0sRUFBRSxNQUFNLElBQUksT0FBTztBQUN6QixZQUFNLEVBQUUsVUFBVSxRQUFRLE9BQU8sSUFBSSxzQkFBc0I7QUFDM0QsWUFBTSxDQUFDLGtCQUFrQixTQUFTLElBQUksTUFBTSxnQkFBZ0IsUUFBUTtBQUNwRSxZQUFNLFdBQVcsS0FBSyxPQUFPLE1BQU07QUFDbkMsWUFBTSxpQkFBaUIsTUFBTSxZQUFZLFFBQVEsUUFBUTtBQUN6RCxVQUFJO0FBQ0EsY0FBTSxjQUFjLE1BQU0sTUFBTSxPQUFPLGdCQUFnQixpQkFDbEQsUUFBUSw0REFBNEQsQ0FBQyxHQUFHLGFBQWEsTUFBTSxXQUFXLE1BQU0saUJBQWlCO0FBQzlILGdCQUFNQSxPQUFNLE9BQU8sT0FBTztBQUMxQixnQkFBTSxjQUFjLEtBQUssTUFBTSxFQUFFLElBQUk7QUFBQSxZQUNqQyxNQUFNQSxLQUFJLElBQUksTUFBTTtBQUFBLFlBQ3BCLFFBQVFBLEtBQUksSUFBSSxRQUFRO0FBQUEsWUFDeEIsUUFBUUEsS0FBSSxJQUFJLFFBQVE7QUFBQSxVQUM1QixDQUFDO0FBQ0QsY0FBSSxNQUFNO0FBQ04sd0JBQVksSUFBSSxTQUFTLFdBQVcsRUFBRSxHQUFHLElBQUk7QUFBQSxVQUNqRDtBQUNBLGNBQUksY0FBYztBQUNkLG1CQUFPLFlBQVksT0FBTyxhQUFhLFVBQVUsQ0FBQyxFQUFFLEtBQUssQ0FBQztBQUFBLFVBQzlEO0FBQ0EsaUJBQU8sWUFBWSxPQUFPLE1BQU07QUFBQSxRQUNwQyxDQUFDLEVBQ0ksUUFBUSxvQkFBb0IsUUFBUSxFQUNwQyxRQUFRLG9CQUFvQixPQUFPLE9BQU8sRUFBRSxPQUFPLE9BQU8sQ0FBQyxFQUMzRCxRQUFRLHFCQUFxQixRQUFRLENBQUM7QUFFM0MsZUFBTyxJQUFJLFlBQVksS0FBSyxhQUFhLFNBQVM7QUFDbEQsZUFBTztBQUFBLE1BQ1gsU0FDTyxLQUFQO0FBQ0ksZ0JBQVEsTUFBTSwyQkFBMkIsbUJBQW1CLEdBQUc7QUFDL0QsWUFBSSxTQUFTLE9BQU8sNEJBQTRCO0FBQUEsTUFDcEQ7QUFBQSxJQUNKO0FBQ0EsYUFBUyxjQUFjLE1BQU0sYUFBYTtBQS9sQjFDO0FBZ21CSSxjQUFPLGlCQUFZLFdBQVcsTUFBTSxNQUFNLENBQUMsTUFBcEMsWUFBeUM7QUFBQSxJQUNwRDtBQUNBLGFBQVMsb0JBQW9CO0FBQ3pCLFlBQU0sY0FBYyxDQUFDO0FBQ3JCLFVBQUksQ0FBQyw4QkFBOEIsR0FBRztBQUNsQyxlQUFPO0FBQUEsTUFDWDtBQUNBLFlBQU0sRUFBRSxNQUFNLElBQUksT0FBTztBQUN6QixZQUFNLEVBQUUsT0FBTyxJQUFJLHNCQUFzQjtBQUN6QyxZQUFNLG9CQUFvQixNQUFNLHNCQUFzQixTQUFTLGNBQWMsTUFBTSxDQUFDO0FBQ3BGLFVBQUksQ0FBQyxtQkFBbUI7QUFDcEIsY0FBTSxJQUFJLDhCQUE4QixvQ0FBb0M7QUFBQSxNQUNoRjtBQUNBLGVBQVMsTUFBTSxnQkFBZ0IsbUJBQW1CLENBQUMsU0FBUztBQUN4RCxZQUFJLGdCQUFnQixTQUFTLE9BQU87QUFDaEMsZ0JBQU0sT0FBTyxnQkFBZ0IsTUFBTSxNQUFNO0FBQ3pDLGNBQUksTUFBTTtBQUNOLGtCQUFNLGFBQWEsV0FBVyxNQUFNLE1BQU07QUFDMUMsd0JBQVksVUFBVSxJQUFJO0FBQUEsVUFDOUI7QUFBQSxRQUNKO0FBQUEsTUFDSixDQUFDO0FBQ0QsYUFBTztBQUFBLElBQ1g7QUFFQSxhQUFTTyxnQ0FBK0I7QUF6bkJ4QztBQTBuQkksWUFBTSxFQUFFLElBQUksSUFBSTtBQUVoQixZQUFNLG1CQUFtQixJQUFJLGdCQUFnQixRQUFRLGFBQWE7QUFDbEUsVUFBSSxvQkFBb0IsaUJBQWlCLFNBQVM7QUFDOUMsZUFBTztBQUFBLE1BQ1g7QUFFQSxZQUFNLGdCQUFnQixJQUFJLFFBQVEsVUFBVSxnQkFBZ0I7QUFDNUQsYUFBTyxtQkFBaUIseUJBQWMsYUFBZCxtQkFBd0IsVUFBeEIsbUJBQStCO0FBQUEsSUFDM0Q7QUFLQSxhQUFTRCxpQ0FBZ0M7QUF4b0J6QztBQXlvQkksWUFBTSxFQUFFLElBQUksSUFBSTtBQUVoQixVQUFJLElBQUksUUFBUSxVQUFVLFVBQVUsR0FBRztBQUNuQyxlQUFPO0FBQUEsTUFDWDtBQUVBLFlBQU0sZ0JBQWdCLElBQUksUUFBUSxVQUFVLGdCQUFnQjtBQUM1RCxhQUFPLG1CQUFpQix5QkFBYyxhQUFkLG1CQUF3QixXQUF4QixtQkFBZ0M7QUFBQSxJQUM1RDtBQUNBLGFBQVMsaUNBQWlDO0FBbHBCMUM7QUFtcEJJLFlBQU0sRUFBRSxJQUFJLElBQUk7QUFFaEIsWUFBTSxnQkFBZ0IsSUFBSSxRQUFRLFVBQVUsZ0JBQWdCO0FBQzVELGFBQU8sbUJBQWlCLHlCQUFjLGFBQWQsbUJBQXdCLFlBQXhCLG1CQUFpQztBQUFBLElBQzdEO0FBQ0EsYUFBUyxtQ0FBbUM7QUF4cEI1QztBQXlwQkksWUFBTSxFQUFFLElBQUksSUFBSTtBQUVoQixZQUFNLGdCQUFnQixJQUFJLFFBQVEsVUFBVSxnQkFBZ0I7QUFDNUQsYUFBTyxtQkFBaUIseUJBQWMsYUFBZCxtQkFBd0IsY0FBeEIsbUJBQW1DO0FBQUEsSUFDL0Q7QUFDQSxhQUFTLGdDQUFnQztBQTlwQnpDO0FBK3BCSSxZQUFNLEVBQUUsSUFBSSxJQUFJO0FBRWhCLFlBQU0sZ0JBQWdCLElBQUksUUFBUSxVQUFVLGdCQUFnQjtBQUM1RCxhQUFPLG1CQUFpQix5QkFBYyxhQUFkLG1CQUF3QixXQUF4QixtQkFBZ0M7QUFBQSxJQUM1RDtBQUNBLGFBQVMsd0JBQXdCLGFBQWE7QUFDMUMsWUFBTSxjQUFjO0FBQUEsUUFDaEIsS0FBSztBQUFBLFFBQ0wsTUFBTTtBQUFBLFFBQ04sT0FBTztBQUFBLFFBQ1AsU0FBUztBQUFBLFFBQ1QsTUFBTTtBQUFBLE1BQ1YsRUFBRSxXQUFXO0FBQ2IsYUFBTyxZQUFZO0FBQUEsSUFDdkI7QUFDQSxhQUFTLG1CQUFtQixhQUFhLE1BQU07QUFDM0MsWUFBTSxXQUFXO0FBQUEsUUFDYixLQUFLUjtBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsTUFBTUs7QUFBQSxNQUNWO0FBQ0EsYUFBTyxTQUFTLFdBQVcsRUFBRSxJQUFJO0FBQUEsSUFDckM7QUFFQSxZQUFRLDRCQUE0QjtBQUNwQyxZQUFRLDhCQUE4QjtBQUN0QyxZQUFRLGdDQUFnQztBQUN4QyxZQUFRLDZCQUE2QjtBQUNyQyxZQUFRLDZCQUE2QjtBQUNyQyxZQUFRLCtCQUErQkk7QUFDdkMsWUFBUSxpQ0FBaUM7QUFDekMsWUFBUSxtQ0FBbUM7QUFDM0MsWUFBUSxnQ0FBZ0NEO0FBQ3hDLFlBQVEsZ0NBQWdDO0FBQ3hDLFlBQVEsa0JBQWtCUjtBQUMxQixZQUFRLG9CQUFvQjtBQUM1QixZQUFRLHFCQUFxQjtBQUM3QixZQUFRLHNCQUFzQjtBQUM5QixZQUFRLG1CQUFtQks7QUFDM0IsWUFBUSxtQkFBbUI7QUFDM0IsWUFBUSxtQkFBbUJEO0FBQzNCLFlBQVEscUJBQXFCO0FBQzdCLFlBQVEsdUJBQXVCO0FBQy9CLFlBQVEsb0JBQW9CRztBQUM1QixZQUFRLG9CQUFvQjtBQUM1QixZQUFRLGVBQWVKO0FBQ3ZCLFlBQVEsdUJBQXVCO0FBQy9CLFlBQVEsa0JBQWtCO0FBQzFCLFlBQVEsa0JBQWtCO0FBQzFCLFlBQVEsYUFBYTtBQUNyQixZQUFRLGlCQUFpQjtBQUN6QixZQUFRLHlCQUF5QjtBQUNqQyxZQUFRLDBCQUEwQjtBQUNsQyxZQUFRLG1CQUFtQjtBQUMzQixZQUFRLDJCQUEyQjtBQUNuQyxZQUFRLGtCQUFrQjtBQUMxQixZQUFRLGdCQUFnQkc7QUFDeEIsWUFBUSx3QkFBd0I7QUFDaEMsWUFBUSxnQkFBZ0I7QUFDeEIsWUFBUSx3QkFBd0I7QUFBQTtBQUFBOzs7QUMxdEJoQztBQUFBO0FBQUE7QUFBQTtBQUFBOzs7QUNBQSxJQUFBSSxtQkFBd0M7OztBQ0NqQyxTQUFTLE9BQU87QUFBQztBQXNDakIsU0FBUyxJQUFJLElBQUk7QUFDdkIsU0FBTyxHQUFHO0FBQ1g7QUFFTyxTQUFTLGVBQWU7QUFDOUIsU0FBTyx1QkFBTyxPQUFPLElBQUk7QUFDMUI7QUFNTyxTQUFTLFFBQVEsS0FBSztBQUM1QixNQUFJLFFBQVEsR0FBRztBQUNoQjtBQU1PLFNBQVMsWUFBWSxPQUFPO0FBQ2xDLFNBQU8sT0FBTyxVQUFVO0FBQ3pCO0FBR08sU0FBUyxlQUFlLEdBQUcsR0FBRztBQUNwQyxTQUFPLEtBQUssSUFBSSxLQUFLLElBQUksTUFBTSxLQUFNLEtBQUssT0FBTyxNQUFNLFlBQWEsT0FBTyxNQUFNO0FBQ2xGO0FBc0RPLFNBQVMsU0FBUyxLQUFLO0FBQzdCLFNBQU8sT0FBTyxLQUFLLEdBQUcsRUFBRSxXQUFXO0FBQ3BDO0FBU08sU0FBUyxVQUFVLFVBQVUsV0FBVztBQUM5QyxNQUFJLFNBQVMsTUFBTTtBQUNsQixlQUFXLFlBQVksV0FBVztBQUNqQyxlQUFTLE1BQVM7QUFBQSxJQUNuQjtBQUNBLFdBQU87QUFBQSxFQUNSO0FBQ0EsUUFBTSxRQUFRLE1BQU0sVUFBVSxHQUFHLFNBQVM7QUFDMUMsU0FBTyxNQUFNLGNBQWMsTUFBTSxNQUFNLFlBQVksSUFBSTtBQUN4RDtBQWlCTyxTQUFTLG9CQUFvQixXQUFXLE9BQU8sVUFBVTtBQUMvRCxZQUFVLEdBQUcsV0FBVyxLQUFLLFVBQVUsT0FBTyxRQUFRLENBQUM7QUFDeEQ7OztBQzlKTyxJQUFNLFVBQ1osT0FBTyxXQUFXLGNBQ2YsU0FDQSxPQUFPLGVBQWUsY0FDdEI7QUFBQTtBQUFBLEVBRUE7QUFBQTs7O0FDQUcsSUFBTSwwQkFBTixNQUE4QjtBQUFBO0FBQUEsRUFrQnBDLFlBQVksU0FBUztBQVpyQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsc0NBQWEsYUFBYSxVQUFVLG9CQUFJLFFBQVEsSUFBSTtBQU1wRDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBR0E7QUFBQTtBQUlDLFNBQUssVUFBVTtBQUFBLEVBQ2hCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBT0EsUUFBUUMsVUFBUyxVQUFVO0FBQzFCLFNBQUssV0FBVyxJQUFJQSxVQUFTLFFBQVE7QUFDckMsU0FBSyxhQUFhLEVBQUUsUUFBUUEsVUFBUyxLQUFLLE9BQU87QUFDakQsV0FBTyxNQUFNO0FBQ1osV0FBSyxXQUFXLE9BQU9BLFFBQU87QUFDOUIsV0FBSyxVQUFVLFVBQVVBLFFBQU87QUFBQSxJQUNqQztBQUFBLEVBQ0Q7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUtBLGVBQWU7QUE5Q2hCO0FBK0NFLFlBQ0MsVUFBSyxjQUFMLFlBQ0MsS0FBSyxZQUFZLElBQUksZUFBZSxDQUFDLFlBQVk7QUFqRHJELFVBQUFDO0FBa0RJLGlCQUFXLFNBQVMsU0FBUztBQUM1QixnQ0FBd0IsUUFBUSxJQUFJLE1BQU0sUUFBUSxLQUFLO0FBQ3ZELFNBQUFBLE1BQUEsS0FBSyxXQUFXLElBQUksTUFBTSxNQUFNLE1BQWhDLGdCQUFBQSxJQUFvQztBQUFBLE1BQ3JDO0FBQUEsSUFDRCxDQUFDO0FBQUEsRUFFSDtBQUNEO0FBR0Esd0JBQXdCLFVBQVUsYUFBYSxVQUFVLG9CQUFJLFFBQVEsSUFBSTs7O0FDdER6RSxJQUFJLGVBQWU7QUFLWixTQUFTLGtCQUFrQjtBQUNqQyxpQkFBZTtBQUNoQjtBQUtPLFNBQVMsZ0JBQWdCO0FBQy9CLGlCQUFlO0FBQ2hCO0FBMEhPLFNBQVMsT0FBTyxRQUFRLE1BQU07QUFDcEMsU0FBTyxZQUFZLElBQUk7QUFDeEI7QUFRTyxTQUFTLGNBQWMsUUFBUSxnQkFBZ0IsUUFBUTtBQUM3RCxRQUFNLG1CQUFtQixtQkFBbUIsTUFBTTtBQUNsRCxNQUFJLENBQUMsaUJBQWlCLGVBQWUsY0FBYyxHQUFHO0FBQ3JELFVBQU0sUUFBUSxRQUFRLE9BQU87QUFDN0IsVUFBTSxLQUFLO0FBQ1gsVUFBTSxjQUFjO0FBQ3BCLHNCQUFrQixrQkFBa0IsS0FBSztBQUFBLEVBQzFDO0FBQ0Q7QUFNTyxTQUFTLG1CQUFtQixNQUFNO0FBQ3hDLE1BQUksQ0FBQztBQUFNLFdBQU87QUFDbEIsUUFBTSxPQUFPLEtBQUssY0FBYyxLQUFLLFlBQVksSUFBSSxLQUFLO0FBQzFELE1BQUk7QUFBQSxFQUFtQyxLQUFNLE1BQU07QUFDbEQ7QUFBQTtBQUFBLE1BQWtDO0FBQUE7QUFBQSxFQUNuQztBQUNBLFNBQU8sS0FBSztBQUNiO0FBdUJBLFNBQVMsa0JBQWtCLE1BQU0sT0FBTztBQUN2QztBQUFBO0FBQUEsSUFBZ0MsS0FBTSxRQUFRO0FBQUEsSUFBTTtBQUFBLEVBQUs7QUFDekQsU0FBTyxNQUFNO0FBQ2Q7QUF1Q08sU0FBUyxPQUFPLFFBQVEsTUFBTSxRQUFRO0FBQzVDLFNBQU8sYUFBYSxNQUFNLFVBQVUsSUFBSTtBQUN6QztBQW9CTyxTQUFTLE9BQU8sTUFBTTtBQUM1QixNQUFJLEtBQUssWUFBWTtBQUNwQixTQUFLLFdBQVcsWUFBWSxJQUFJO0FBQUEsRUFDakM7QUFDRDtBQUlPLFNBQVMsYUFBYSxZQUFZLFdBQVc7QUFDbkQsV0FBUyxJQUFJLEdBQUcsSUFBSSxXQUFXLFFBQVEsS0FBSyxHQUFHO0FBQzlDLFFBQUksV0FBVyxDQUFDO0FBQUcsaUJBQVcsQ0FBQyxFQUFFLEVBQUUsU0FBUztBQUFBLEVBQzdDO0FBQ0Q7QUFPTyxTQUFTLFFBQVEsTUFBTTtBQUM3QixTQUFPLFNBQVMsY0FBYyxJQUFJO0FBQ25DO0FBdUNPLFNBQVMsWUFBWSxNQUFNO0FBQ2pDLFNBQU8sU0FBUyxnQkFBZ0IsOEJBQThCLElBQUk7QUFDbkU7QUFNTyxTQUFTLEtBQUssTUFBTTtBQUMxQixTQUFPLFNBQVMsZUFBZSxJQUFJO0FBQ3BDO0FBSU8sU0FBUyxRQUFRO0FBQ3ZCLFNBQU8sS0FBSyxHQUFHO0FBQ2hCO0FBSU8sU0FBUyxRQUFRO0FBQ3ZCLFNBQU8sS0FBSyxFQUFFO0FBQ2Y7QUFpQk8sU0FBUyxPQUFPLE1BQU0sT0FBTyxTQUFTLFNBQVM7QUFDckQsT0FBSyxpQkFBaUIsT0FBTyxTQUFTLE9BQU87QUFDN0MsU0FBTyxNQUFNLEtBQUssb0JBQW9CLE9BQU8sU0FBUyxPQUFPO0FBQzlEO0FBd0RPLFNBQVMsS0FBSyxNQUFNLFdBQVcsT0FBTztBQUM1QyxNQUFJLFNBQVM7QUFBTSxTQUFLLGdCQUFnQixTQUFTO0FBQUEsV0FDeEMsS0FBSyxhQUFhLFNBQVMsTUFBTTtBQUFPLFNBQUssYUFBYSxXQUFXLEtBQUs7QUFDcEY7QUFnTU8sU0FBUyxTQUFTQyxVQUFTO0FBQ2pDLFNBQU8sTUFBTSxLQUFLQSxTQUFRLFVBQVU7QUFDckM7QUFpTk8sU0FBUyxTQUFTQyxPQUFNLE1BQU07QUFDcEMsU0FBTyxLQUFLO0FBQ1osTUFBSUEsTUFBSyxTQUFTO0FBQU07QUFDeEIsRUFBQUEsTUFBSztBQUFBLEVBQThCO0FBQ3BDO0FBNkJPLFNBQVMsZ0JBQWdCLE9BQU8sT0FBTztBQUM3QyxRQUFNLFFBQVEsU0FBUyxPQUFPLEtBQUs7QUFDcEM7QUFjTyxTQUFTLFVBQVUsTUFBTSxLQUFLLE9BQU8sV0FBVztBQUN0RCxNQUFJLFNBQVMsTUFBTTtBQUNsQixTQUFLLE1BQU0sZUFBZSxHQUFHO0FBQUEsRUFDOUIsT0FBTztBQUNOLFNBQUssTUFBTSxZQUFZLEtBQUssT0FBTyxZQUFZLGNBQWMsRUFBRTtBQUFBLEVBQ2hFO0FBQ0Q7QUFpVk8sU0FBUywwQkFBMEJDLFVBQVM7QUFDbEQsUUFBTSxTQUFTLENBQUM7QUFDaEIsRUFBQUEsU0FBUSxXQUFXO0FBQUE7QUFBQSxJQUNXLENBQUMsU0FBUztBQUN0QyxhQUFPLEtBQUssUUFBUSxTQUFTLElBQUk7QUFBQSxJQUNsQztBQUFBLEVBQ0Q7QUFDQSxTQUFPO0FBQ1I7OztBQ3RzQ08sSUFBSTtBQUdKLFNBQVMsc0JBQXNCLFdBQVc7QUFDaEQsc0JBQW9CO0FBQ3JCO0FBRU8sU0FBUyx3QkFBd0I7QUFDdkMsTUFBSSxDQUFDO0FBQW1CLFVBQU0sSUFBSSxNQUFNLGtEQUFrRDtBQUMxRixTQUFPO0FBQ1I7QUEwQ08sU0FBUyxZQUFZLElBQUk7QUFDL0Isd0JBQXNCLEVBQUUsR0FBRyxhQUFhLEtBQUssRUFBRTtBQUNoRDs7O0FDckRPLElBQU0sbUJBQW1CLENBQUM7QUFFMUIsSUFBTSxvQkFBb0IsQ0FBQztBQUVsQyxJQUFJLG1CQUFtQixDQUFDO0FBRXhCLElBQU0sa0JBQWtCLENBQUM7QUFFekIsSUFBTSxtQkFBbUMsd0JBQVEsUUFBUTtBQUV6RCxJQUFJLG1CQUFtQjtBQUdoQixTQUFTLGtCQUFrQjtBQUNqQyxNQUFJLENBQUMsa0JBQWtCO0FBQ3RCLHVCQUFtQjtBQUNuQixxQkFBaUIsS0FBSyxLQUFLO0FBQUEsRUFDNUI7QUFDRDtBQVNPLFNBQVMsb0JBQW9CLElBQUk7QUFDdkMsbUJBQWlCLEtBQUssRUFBRTtBQUN6QjtBQXlCQSxJQUFNLGlCQUFpQixvQkFBSSxJQUFJO0FBRS9CLElBQUksV0FBVztBQUdSLFNBQVMsUUFBUTtBQUl2QixNQUFJLGFBQWEsR0FBRztBQUNuQjtBQUFBLEVBQ0Q7QUFDQSxRQUFNLGtCQUFrQjtBQUN4QixLQUFHO0FBR0YsUUFBSTtBQUNILGFBQU8sV0FBVyxpQkFBaUIsUUFBUTtBQUMxQyxjQUFNLFlBQVksaUJBQWlCLFFBQVE7QUFDM0M7QUFDQSw4QkFBc0IsU0FBUztBQUMvQixlQUFPLFVBQVUsRUFBRTtBQUFBLE1BQ3BCO0FBQUEsSUFDRCxTQUFTLEdBQVA7QUFFRCx1QkFBaUIsU0FBUztBQUMxQixpQkFBVztBQUNYLFlBQU07QUFBQSxJQUNQO0FBQ0EsMEJBQXNCLElBQUk7QUFDMUIscUJBQWlCLFNBQVM7QUFDMUIsZUFBVztBQUNYLFdBQU8sa0JBQWtCO0FBQVEsd0JBQWtCLElBQUksRUFBRTtBQUl6RCxhQUFTLElBQUksR0FBRyxJQUFJLGlCQUFpQixRQUFRLEtBQUssR0FBRztBQUNwRCxZQUFNLFdBQVcsaUJBQWlCLENBQUM7QUFDbkMsVUFBSSxDQUFDLGVBQWUsSUFBSSxRQUFRLEdBQUc7QUFFbEMsdUJBQWUsSUFBSSxRQUFRO0FBQzNCLGlCQUFTO0FBQUEsTUFDVjtBQUFBLElBQ0Q7QUFDQSxxQkFBaUIsU0FBUztBQUFBLEVBQzNCLFNBQVMsaUJBQWlCO0FBQzFCLFNBQU8sZ0JBQWdCLFFBQVE7QUFDOUIsb0JBQWdCLElBQUksRUFBRTtBQUFBLEVBQ3ZCO0FBQ0EscUJBQW1CO0FBQ25CLGlCQUFlLE1BQU07QUFDckIsd0JBQXNCLGVBQWU7QUFDdEM7QUFHQSxTQUFTLE9BQU8sSUFBSTtBQUNuQixNQUFJLEdBQUcsYUFBYSxNQUFNO0FBQ3pCLE9BQUcsT0FBTztBQUNWLFlBQVEsR0FBRyxhQUFhO0FBQ3hCLFVBQU0sUUFBUSxHQUFHO0FBQ2pCLE9BQUcsUUFBUSxDQUFDLEVBQUU7QUFDZCxPQUFHLFlBQVksR0FBRyxTQUFTLEVBQUUsR0FBRyxLQUFLLEtBQUs7QUFDMUMsT0FBRyxhQUFhLFFBQVEsbUJBQW1CO0FBQUEsRUFDNUM7QUFDRDtBQU9PLFNBQVMsdUJBQXVCLEtBQUs7QUFDM0MsUUFBTSxXQUFXLENBQUM7QUFDbEIsUUFBTSxVQUFVLENBQUM7QUFDakIsbUJBQWlCLFFBQVEsQ0FBQyxNQUFPLElBQUksUUFBUSxDQUFDLE1BQU0sS0FBSyxTQUFTLEtBQUssQ0FBQyxJQUFJLFFBQVEsS0FBSyxDQUFDLENBQUU7QUFDNUYsVUFBUSxRQUFRLENBQUMsTUFBTSxFQUFFLENBQUM7QUFDMUIscUJBQW1CO0FBQ3BCOzs7QUNuR0EsSUFBTSxXQUFXLG9CQUFJLElBQUk7QUFLekIsSUFBSTtBQUlHLFNBQVMsZUFBZTtBQUM5QixXQUFTO0FBQUEsSUFDUixHQUFHO0FBQUEsSUFDSCxHQUFHLENBQUM7QUFBQSxJQUNKLEdBQUc7QUFBQTtBQUFBLEVBQ0o7QUFDRDtBQUlPLFNBQVMsZUFBZTtBQUM5QixNQUFJLENBQUMsT0FBTyxHQUFHO0FBQ2QsWUFBUSxPQUFPLENBQUM7QUFBQSxFQUNqQjtBQUNBLFdBQVMsT0FBTztBQUNqQjtBQU9PLFNBQVMsY0FBYyxPQUFPLE9BQU87QUFDM0MsTUFBSSxTQUFTLE1BQU0sR0FBRztBQUNyQixhQUFTLE9BQU8sS0FBSztBQUNyQixVQUFNLEVBQUUsS0FBSztBQUFBLEVBQ2Q7QUFDRDtBQVNPLFNBQVMsZUFBZSxPQUFPLE9BQU9DLFNBQVEsVUFBVTtBQUM5RCxNQUFJLFNBQVMsTUFBTSxHQUFHO0FBQ3JCLFFBQUksU0FBUyxJQUFJLEtBQUs7QUFBRztBQUN6QixhQUFTLElBQUksS0FBSztBQUNsQixXQUFPLEVBQUUsS0FBSyxNQUFNO0FBQ25CLGVBQVMsT0FBTyxLQUFLO0FBQ3JCLFVBQUksVUFBVTtBQUNiLFlBQUlBO0FBQVEsZ0JBQU0sRUFBRSxDQUFDO0FBQ3JCLGlCQUFTO0FBQUEsTUFDVjtBQUFBLElBQ0QsQ0FBQztBQUNELFVBQU0sRUFBRSxLQUFLO0FBQUEsRUFDZCxXQUFXLFVBQVU7QUFDcEIsYUFBUztBQUFBLEVBQ1Y7QUFDRDs7O0FDMUZPLFNBQVMsa0JBQWtCLHdCQUF3QjtBQUN6RCxVQUFPLGlFQUF3QixZQUFXLFNBQ3ZDLHlCQUNBLE1BQU0sS0FBSyxzQkFBc0I7QUFDckM7OztBQ1RBLElBQU07QUFBQTtBQUFBLEVBQTRDO0FBQUEsSUFDakQ7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNEO0FBQUE7QUFRTyxJQUFNLHFCQUFxQixvQkFBSSxJQUFJLENBQUMsR0FBRyxtQkFBbUIsQ0FBQzs7O0FDSDNELFNBQVMsaUJBQWlCLE9BQU87QUFDdkMsV0FBUyxNQUFNLEVBQUU7QUFDbEI7QUFRTyxTQUFTLGdCQUFnQixXQUFXLFFBQVEsUUFBUTtBQUMxRCxRQUFNLEVBQUUsVUFBVSxhQUFhLElBQUksVUFBVTtBQUM3QyxjQUFZLFNBQVMsRUFBRSxRQUFRLE1BQU07QUFFckMsc0JBQW9CLE1BQU07QUFDekIsVUFBTSxpQkFBaUIsVUFBVSxHQUFHLFNBQVMsSUFBSSxHQUFHLEVBQUUsT0FBTyxXQUFXO0FBSXhFLFFBQUksVUFBVSxHQUFHLFlBQVk7QUFDNUIsZ0JBQVUsR0FBRyxXQUFXLEtBQUssR0FBRyxjQUFjO0FBQUEsSUFDL0MsT0FBTztBQUdOLGNBQVEsY0FBYztBQUFBLElBQ3ZCO0FBQ0EsY0FBVSxHQUFHLFdBQVcsQ0FBQztBQUFBLEVBQzFCLENBQUM7QUFDRCxlQUFhLFFBQVEsbUJBQW1CO0FBQ3pDO0FBR08sU0FBUyxrQkFBa0IsV0FBVyxXQUFXO0FBQ3ZELFFBQU0sS0FBSyxVQUFVO0FBQ3JCLE1BQUksR0FBRyxhQUFhLE1BQU07QUFDekIsMkJBQXVCLEdBQUcsWUFBWTtBQUN0QyxZQUFRLEdBQUcsVUFBVTtBQUNyQixPQUFHLFlBQVksR0FBRyxTQUFTLEVBQUUsU0FBUztBQUd0QyxPQUFHLGFBQWEsR0FBRyxXQUFXO0FBQzlCLE9BQUcsTUFBTSxDQUFDO0FBQUEsRUFDWDtBQUNEO0FBR0EsU0FBUyxXQUFXLFdBQVcsR0FBRztBQUNqQyxNQUFJLFVBQVUsR0FBRyxNQUFNLENBQUMsTUFBTSxJQUFJO0FBQ2pDLHFCQUFpQixLQUFLLFNBQVM7QUFDL0Isb0JBQWdCO0FBQ2hCLGNBQVUsR0FBRyxNQUFNLEtBQUssQ0FBQztBQUFBLEVBQzFCO0FBQ0EsWUFBVSxHQUFHLE1BQU8sSUFBSSxLQUFNLENBQUMsS0FBSyxLQUFLLElBQUk7QUFDOUM7QUFhTyxTQUFTLEtBQ2YsV0FDQSxTQUNBQyxXQUNBQyxrQkFDQSxXQUNBLE9BQ0FDLGlCQUFnQixNQUNoQixRQUFRLENBQUMsRUFBRSxHQUNWO0FBQ0QsUUFBTSxtQkFBbUI7QUFDekIsd0JBQXNCLFNBQVM7QUFFL0IsUUFBTSxLQUFNLFVBQVUsS0FBSztBQUFBLElBQzFCLFVBQVU7QUFBQSxJQUNWLEtBQUssQ0FBQztBQUFBO0FBQUEsSUFFTjtBQUFBLElBQ0EsUUFBUTtBQUFBLElBQ1I7QUFBQSxJQUNBLE9BQU8sYUFBYTtBQUFBO0FBQUEsSUFFcEIsVUFBVSxDQUFDO0FBQUEsSUFDWCxZQUFZLENBQUM7QUFBQSxJQUNiLGVBQWUsQ0FBQztBQUFBLElBQ2hCLGVBQWUsQ0FBQztBQUFBLElBQ2hCLGNBQWMsQ0FBQztBQUFBLElBQ2YsU0FBUyxJQUFJLElBQUksUUFBUSxZQUFZLG1CQUFtQixpQkFBaUIsR0FBRyxVQUFVLENBQUMsRUFBRTtBQUFBO0FBQUEsSUFFekYsV0FBVyxhQUFhO0FBQUEsSUFDeEI7QUFBQSxJQUNBLFlBQVk7QUFBQSxJQUNaLE1BQU0sUUFBUSxVQUFVLGlCQUFpQixHQUFHO0FBQUEsRUFDN0M7QUFDQSxFQUFBQSxrQkFBaUJBLGVBQWMsR0FBRyxJQUFJO0FBQ3RDLE1BQUksUUFBUTtBQUNaLEtBQUcsTUFBTUYsWUFDTkEsVUFBUyxXQUFXLFFBQVEsU0FBUyxDQUFDLEdBQUcsQ0FBQyxHQUFHLFFBQVEsU0FBUztBQUM5RCxVQUFNLFFBQVEsS0FBSyxTQUFTLEtBQUssQ0FBQyxJQUFJO0FBQ3RDLFFBQUksR0FBRyxPQUFPLFVBQVUsR0FBRyxJQUFJLENBQUMsR0FBSSxHQUFHLElBQUksQ0FBQyxJQUFJLEtBQU0sR0FBRztBQUN4RCxVQUFJLENBQUMsR0FBRyxjQUFjLEdBQUcsTUFBTSxDQUFDO0FBQUcsV0FBRyxNQUFNLENBQUMsRUFBRSxLQUFLO0FBQ3BELFVBQUk7QUFBTyxtQkFBVyxXQUFXLENBQUM7QUFBQSxJQUNuQztBQUNBLFdBQU87QUFBQSxFQUNQLENBQUMsSUFDRCxDQUFDO0FBQ0osS0FBRyxPQUFPO0FBQ1YsVUFBUTtBQUNSLFVBQVEsR0FBRyxhQUFhO0FBRXhCLEtBQUcsV0FBV0MsbUJBQWtCQSxpQkFBZ0IsR0FBRyxHQUFHLElBQUk7QUFDMUQsTUFBSSxRQUFRLFFBQVE7QUFDbkIsUUFBSSxRQUFRLFNBQVM7QUFDcEIsc0JBQWdCO0FBR2hCLFlBQU0sUUFBUSxTQUFTLFFBQVEsTUFBTTtBQUNyQyxTQUFHLFlBQVksR0FBRyxTQUFTLEVBQUUsS0FBSztBQUNsQyxZQUFNLFFBQVEsTUFBTTtBQUFBLElBQ3JCLE9BQU87QUFFTixTQUFHLFlBQVksR0FBRyxTQUFTLEVBQUU7QUFBQSxJQUM5QjtBQUNBLFFBQUksUUFBUTtBQUFPLG9CQUFjLFVBQVUsR0FBRyxRQUFRO0FBQ3RELG9CQUFnQixXQUFXLFFBQVEsUUFBUSxRQUFRLE1BQU07QUFDekQsa0JBQWM7QUFDZCxVQUFNO0FBQUEsRUFDUDtBQUNBLHdCQUFzQixnQkFBZ0I7QUFDdkM7QUFFTyxJQUFJO0FBRVgsSUFBSSxPQUFPLGdCQUFnQixZQUFZO0FBQ3RDLGtCQUFnQixjQUFjLFlBQVk7QUFBQSxJQW9CekMsWUFBWSxpQkFBaUIsU0FBUyxnQkFBZ0I7QUFDckQsWUFBTTtBQW5CUDtBQUFBO0FBRUE7QUFBQTtBQUVBO0FBQUE7QUFFQTtBQUFBLGtDQUFPO0FBRVA7QUFBQSxpQ0FBTSxDQUFDO0FBRVA7QUFBQSxpQ0FBTTtBQUVOO0FBQUEsbUNBQVEsQ0FBQztBQUVUO0FBQUEsaUNBQU0sQ0FBQztBQUVQO0FBQUEsbUNBQVEsb0JBQUksSUFBSTtBQUlmLFdBQUssU0FBUztBQUNkLFdBQUssTUFBTTtBQUNYLFVBQUksZ0JBQWdCO0FBQ25CLGFBQUssYUFBYSxFQUFFLE1BQU0sT0FBTyxDQUFDO0FBQUEsTUFDbkM7QUFBQSxJQUNEO0FBQUEsSUFFQSxpQkFBaUIsTUFBTSxVQUFVLFNBQVM7QUFJekMsV0FBSyxJQUFJLElBQUksSUFBSSxLQUFLLElBQUksSUFBSSxLQUFLLENBQUM7QUFDcEMsV0FBSyxJQUFJLElBQUksRUFBRSxLQUFLLFFBQVE7QUFDNUIsVUFBSSxLQUFLLEtBQUs7QUFDYixjQUFNLFFBQVEsS0FBSyxJQUFJLElBQUksTUFBTSxRQUFRO0FBQ3pDLGFBQUssTUFBTSxJQUFJLFVBQVUsS0FBSztBQUFBLE1BQy9CO0FBQ0EsWUFBTSxpQkFBaUIsTUFBTSxVQUFVLE9BQU87QUFBQSxJQUMvQztBQUFBLElBRUEsb0JBQW9CLE1BQU0sVUFBVSxTQUFTO0FBQzVDLFlBQU0sb0JBQW9CLE1BQU0sVUFBVSxPQUFPO0FBQ2pELFVBQUksS0FBSyxLQUFLO0FBQ2IsY0FBTSxRQUFRLEtBQUssTUFBTSxJQUFJLFFBQVE7QUFDckMsWUFBSSxPQUFPO0FBQ1YsZ0JBQU07QUFDTixlQUFLLE1BQU0sT0FBTyxRQUFRO0FBQUEsUUFDM0I7QUFBQSxNQUNEO0FBQUEsSUFDRDtBQUFBLElBRUEsTUFBTSxvQkFBb0I7QUFDekIsV0FBSyxPQUFPO0FBQ1osVUFBSSxDQUFDLEtBQUssS0FBSztBQU1kLFlBQVMsY0FBVCxTQUFxQixNQUFNO0FBQzFCLGlCQUFPLE1BQU07QUFDWixnQkFBSTtBQUNKLGtCQUFNLE1BQU07QUFBQSxjQUNYLEdBQUcsU0FBUyxTQUFTO0FBQ3BCLHVCQUFPLFFBQVEsTUFBTTtBQUNyQixvQkFBSSxTQUFTLFdBQVc7QUFDdkIsdUJBQUssTUFBTSxRQUFRLElBQUk7QUFBQSxnQkFDeEI7QUFBQSxjQUNEO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxjQUtBLEdBQUcsU0FBUyxNQUFNLFFBQVEsUUFBUTtBQUNqQyx1QkFBTyxRQUFRLE1BQU0sTUFBTTtBQUFBLGNBQzVCO0FBQUEsY0FDQSxHQUFHLFNBQVMsUUFBUSxXQUFXO0FBQzlCLG9CQUFJLFdBQVc7QUFDZCx5QkFBTyxJQUFJO0FBQUEsZ0JBQ1o7QUFBQSxjQUNEO0FBQUEsWUFDRDtBQUNBLG1CQUFPO0FBQUEsVUFDUjtBQUFBLFFBQ0Q7QUE3QkEsY0FBTSxRQUFRLFFBQVE7QUFDdEIsWUFBSSxDQUFDLEtBQUssTUFBTTtBQUNmO0FBQUEsUUFDRDtBQTJCQSxjQUFNLFVBQVUsQ0FBQztBQUNqQixjQUFNLGlCQUFpQiwwQkFBMEIsSUFBSTtBQUNyRCxtQkFBVyxRQUFRLEtBQUssS0FBSztBQUM1QixjQUFJLFFBQVEsZ0JBQWdCO0FBQzNCLG9CQUFRLElBQUksSUFBSSxDQUFDLFlBQVksSUFBSSxDQUFDO0FBQUEsVUFDbkM7QUFBQSxRQUNEO0FBQ0EsbUJBQVcsYUFBYSxLQUFLLFlBQVk7QUFFeEMsZ0JBQU0sT0FBTyxLQUFLLE1BQU0sVUFBVSxJQUFJO0FBQ3RDLGNBQUksRUFBRSxRQUFRLEtBQUssTUFBTTtBQUN4QixpQkFBSyxJQUFJLElBQUksSUFBSSx5QkFBeUIsTUFBTSxVQUFVLE9BQU8sS0FBSyxPQUFPLFFBQVE7QUFBQSxVQUN0RjtBQUFBLFFBQ0Q7QUFDQSxhQUFLLE1BQU0sSUFBSSxLQUFLLE9BQU87QUFBQSxVQUMxQixRQUFRLEtBQUssY0FBYztBQUFBLFVBQzNCLE9BQU87QUFBQSxZQUNOLEdBQUcsS0FBSztBQUFBLFlBQ1I7QUFBQSxZQUNBLFNBQVM7QUFBQSxjQUNSLEtBQUssQ0FBQztBQUFBLFlBQ1A7QUFBQSxVQUNEO0FBQUEsUUFDRCxDQUFDO0FBR0QsY0FBTSxxQkFBcUIsTUFBTTtBQUNoQyxlQUFLLE1BQU07QUFDWCxxQkFBVyxPQUFPLEtBQUssT0FBTztBQUM3QixpQkFBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssSUFBSSxHQUFHLE1BQU0sR0FBRyxDQUFDO0FBQ3RELGdCQUFJLEtBQUssTUFBTSxHQUFHLEVBQUUsU0FBUztBQUM1QixvQkFBTSxrQkFBa0I7QUFBQSxnQkFDdkI7QUFBQSxnQkFDQSxLQUFLLElBQUksR0FBRztBQUFBLGdCQUNaLEtBQUs7QUFBQSxnQkFDTDtBQUFBLGNBQ0Q7QUFDQSxrQkFBSSxtQkFBbUIsTUFBTTtBQUM1QixxQkFBSyxnQkFBZ0IsS0FBSyxNQUFNLEdBQUcsRUFBRSxhQUFhLEdBQUc7QUFBQSxjQUN0RCxPQUFPO0FBQ04scUJBQUssYUFBYSxLQUFLLE1BQU0sR0FBRyxFQUFFLGFBQWEsS0FBSyxlQUFlO0FBQUEsY0FDcEU7QUFBQSxZQUNEO0FBQUEsVUFDRDtBQUNBLGVBQUssTUFBTTtBQUFBLFFBQ1o7QUFDQSxhQUFLLElBQUksR0FBRyxhQUFhLEtBQUssa0JBQWtCO0FBQ2hELDJCQUFtQjtBQUVuQixtQkFBVyxRQUFRLEtBQUssS0FBSztBQUM1QixxQkFBVyxZQUFZLEtBQUssSUFBSSxJQUFJLEdBQUc7QUFDdEMsa0JBQU0sUUFBUSxLQUFLLElBQUksSUFBSSxNQUFNLFFBQVE7QUFDekMsaUJBQUssTUFBTSxJQUFJLFVBQVUsS0FBSztBQUFBLFVBQy9CO0FBQUEsUUFDRDtBQUNBLGFBQUssTUFBTSxDQUFDO0FBQUEsTUFDYjtBQUFBLElBQ0Q7QUFBQTtBQUFBO0FBQUEsSUFJQSx5QkFBeUJFLE9BQU0sV0FBVyxVQUFVO0FBL1R0RDtBQWdVRyxVQUFJLEtBQUs7QUFBSztBQUNkLE1BQUFBLFFBQU8sS0FBSyxNQUFNQSxLQUFJO0FBQ3RCLFdBQUssSUFBSUEsS0FBSSxJQUFJLHlCQUF5QkEsT0FBTSxVQUFVLEtBQUssT0FBTyxRQUFRO0FBQzlFLGlCQUFLLFFBQUwsbUJBQVUsS0FBSyxFQUFFLENBQUNBLEtBQUksR0FBRyxLQUFLLElBQUlBLEtBQUksRUFBRTtBQUFBLElBQ3pDO0FBQUEsSUFFQSx1QkFBdUI7QUFDdEIsV0FBSyxPQUFPO0FBRVosY0FBUSxRQUFRLEVBQUUsS0FBSyxNQUFNO0FBQzVCLFlBQUksQ0FBQyxLQUFLLE1BQU07QUFDZixlQUFLLElBQUksU0FBUztBQUNsQixlQUFLLE1BQU07QUFBQSxRQUNaO0FBQUEsTUFDRCxDQUFDO0FBQUEsSUFDRjtBQUFBLElBRUEsTUFBTSxnQkFBZ0I7QUFDckIsYUFDQyxPQUFPLEtBQUssS0FBSyxLQUFLLEVBQUU7QUFBQSxRQUN2QixDQUFDLFFBQ0EsS0FBSyxNQUFNLEdBQUcsRUFBRSxjQUFjLGtCQUM3QixDQUFDLEtBQUssTUFBTSxHQUFHLEVBQUUsYUFBYSxJQUFJLFlBQVksTUFBTTtBQUFBLE1BQ3ZELEtBQUs7QUFBQSxJQUVQO0FBQUEsRUFDRDtBQUNEO0FBUUEsU0FBUyx5QkFBeUIsTUFBTSxPQUFPLGtCQUFrQixXQUFXO0FBblc1RTtBQW9XQyxRQUFNLFFBQU8sc0JBQWlCLElBQUksTUFBckIsbUJBQXdCO0FBQ3JDLFVBQVEsU0FBUyxhQUFhLE9BQU8sVUFBVSxZQUFZLFNBQVMsT0FBTztBQUMzRSxNQUFJLENBQUMsYUFBYSxDQUFDLGlCQUFpQixJQUFJLEdBQUc7QUFDMUMsV0FBTztBQUFBLEVBQ1IsV0FBVyxjQUFjLGVBQWU7QUFDdkMsWUFBUSxNQUFNO0FBQUEsTUFDYixLQUFLO0FBQUEsTUFDTCxLQUFLO0FBQ0osZUFBTyxTQUFTLE9BQU8sT0FBTyxLQUFLLFVBQVUsS0FBSztBQUFBLE1BQ25ELEtBQUs7QUFDSixlQUFPLFFBQVEsS0FBSztBQUFBLE1BQ3JCLEtBQUs7QUFDSixlQUFPLFNBQVMsT0FBTyxPQUFPO0FBQUEsTUFDL0I7QUFDQyxlQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0QsT0FBTztBQUNOLFlBQVEsTUFBTTtBQUFBLE1BQ2IsS0FBSztBQUFBLE1BQ0wsS0FBSztBQUNKLGVBQU8sU0FBUyxLQUFLLE1BQU0sS0FBSztBQUFBLE1BQ2pDLEtBQUs7QUFDSixlQUFPO0FBQUEsTUFDUixLQUFLO0FBQ0osZUFBTyxTQUFTLE9BQU8sQ0FBQyxRQUFRO0FBQUEsTUFDakM7QUFDQyxlQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Q7QUFDRDtBQWlFTyxJQUFNLGtCQUFOLE1BQXNCO0FBQUEsRUFBdEI7QUFRTjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBUUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQUdBLFdBQVc7QUFDVixzQkFBa0IsTUFBTSxDQUFDO0FBQ3pCLFNBQUssV0FBVztBQUFBLEVBQ2pCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFRQSxJQUFJLE1BQU0sVUFBVTtBQUNuQixRQUFJLENBQUMsWUFBWSxRQUFRLEdBQUc7QUFDM0IsYUFBTztBQUFBLElBQ1I7QUFDQSxVQUFNLFlBQVksS0FBSyxHQUFHLFVBQVUsSUFBSSxNQUFNLEtBQUssR0FBRyxVQUFVLElBQUksSUFBSSxDQUFDO0FBQ3pFLGNBQVUsS0FBSyxRQUFRO0FBQ3ZCLFdBQU8sTUFBTTtBQUNaLFlBQU0sUUFBUSxVQUFVLFFBQVEsUUFBUTtBQUN4QyxVQUFJLFVBQVU7QUFBSSxrQkFBVSxPQUFPLE9BQU8sQ0FBQztBQUFBLElBQzVDO0FBQUEsRUFDRDtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsRUFNQSxLQUFLLE9BQU87QUFDWCxRQUFJLEtBQUssU0FBUyxDQUFDLFNBQVMsS0FBSyxHQUFHO0FBQ25DLFdBQUssR0FBRyxhQUFhO0FBQ3JCLFdBQUssTUFBTSxLQUFLO0FBQ2hCLFdBQUssR0FBRyxhQUFhO0FBQUEsSUFDdEI7QUFBQSxFQUNEO0FBQ0Q7OztBQzllTyxJQUFNLGlCQUFpQjs7O0FDUDlCLElBQUksT0FBTyxXQUFXO0FBRXJCLEdBQUMsT0FBTyxhQUFhLE9BQU8sV0FBVyxFQUFFLEdBQUcsb0JBQUksSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLGNBQWM7Ozs7Ozs7Ozs7Ozs7O0FDUS9FLGFBQTBELFFBQUEsS0FBQSxNQUFBOzs7Ozs7Ozs7Ozs7Ozs7UUFUL0MsT0FBa0QsSUFBQTtRQUNsRCxRQUFlLElBQUE7TUFDdEI7QUFDSixjQUFXLE1BQUE7QUFDUCxPQUFHLE1BQUs7QUFDUixXQUFPLFNBQVMsRUFBRTs7OztBQUlOLFdBQUU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1psQixzQkFBd0M7QUFFeEMsNENBT087OztBQytCQSxJQUFNLDBCQUFOLE1BQTZCO0FBaUVwQztBQWpFTyxJQUFNLHlCQUFOO0FBQU0sdUJBQ2MsYUFBYTtBQUQzQix1QkFFYyxpQkFBaUI7QUFBQTtBQUYvQix1QkFLYyxtQkFBbUI7QUFBQTtBQUxqQyx1QkFRYyxrQkFBa0I7QUFBQTtBQVJoQyx1QkFXYyxnQkFBZ0I7QUFBQTtBQVg5Qix1QkFjYyxxQkFBcUI7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQWRuQyx1QkF1QmMsWUFBWSxJQUFJO0FBQUEsRUFDbkMsd0JBQXVCLGlCQUFpQixTQUNwQyx3QkFBdUIsZ0JBQWdCLFNBQ3ZDLE9BQ0Esd0JBQXVCLGNBQWMsU0FDckMsd0JBQXVCLG1CQUFtQjtBQUFBLEVBQzlDO0FBQ0o7QUFBQTtBQTlCUyx1QkFpQ2MsZUFBZSxJQUFJO0FBQUEsRUFDdEMsd0JBQXVCLGlCQUFpQixTQUNwQyx3QkFBdUIsZ0JBQWdCLFNBQ3ZDLFNBQ0Esd0JBQXVCLGNBQWMsU0FDckMsT0FDQSx3QkFBdUIsbUJBQW1CO0FBQUEsRUFDOUM7QUFDSjtBQUFBO0FBekNTLHVCQTRDYyxnQkFBZ0IsSUFBSTtBQUFBLEVBQ3ZDLHdCQUF1QixpQkFBaUIsU0FDcEMsd0JBQXVCLGdCQUFnQjtBQUMvQztBQUFBO0FBL0NTLHVCQWtEYyxpQkFBaUI7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFsRC9CLHVCQTZEYyxXQUFXO0FBN0R6Qix1QkE4RGMsa0JBQWtCLElBQUk7QUFBQSxFQUN6Qyx3QkFBSyxTQUFTLFNBQVM7QUFDM0I7OztBRHpGSixJQUFBQyx5Q0FHTztBQUVBLFNBQVMsYUFBYSxLQUFVO0FBQ25DLFNBQU8sSUFBSSxRQUFRLFFBQVEsb0JBQW9CO0FBQ25EO0FBRUEsZUFBc0IsbUJBQ2xCLEtBQ0EsT0FDQSxpQkFDQSxLQUNGO0FBQ0UsUUFBTSxZQUFZLGFBQWEsR0FBRztBQUVsQyxNQUFJLENBQUM7QUFBVyxXQUFPO0FBRXZCLFFBQU0sV0FBVyxtQkFBbUIsS0FBSztBQUFBLElBQ3JDO0FBQUEsRUFDSjtBQUVBLFNBQU8sTUFDSCxVQUFVLFVBTVo7QUFBQSxJQUNFLEVBQUUsYUFBYSxPQUFPLFVBQVUsRUFBRTtBQUFBLElBQ2xDLEdBQUcsV0FBVztBQUFBLEVBQ2xCO0FBQ0o7QUFFTyxJQUFNLG1CQUFtQixPQUM1QixLQUNBLFNBQ2lCO0FBQ2pCLFFBQU0sT0FBTyxLQUFLLFFBQVEsT0FBTyxHQUFHLEVBQUUsTUFBTSxHQUFHO0FBQy9DLE9BQUssSUFBSTtBQUVULE1BQUksS0FBSyxRQUFRO0FBQ2IsVUFBTSxNQUFNLEtBQUssR0FBRyxJQUFJO0FBQ3hCLFFBQUksQ0FBQyxJQUFJLE1BQU0sc0JBQXNCLEdBQUcsR0FBRztBQUN2QyxZQUFNLElBQUksTUFBTSxhQUFhLEdBQUc7QUFBQSxJQUNwQztBQUFBLEVBQ0o7QUFFQSxRQUFNLE9BQU8sSUFBSSxNQUFNLHNCQUFzQixJQUFJO0FBQ2pELE1BQUksTUFBTTtBQUNOLFFBQUksZ0JBQWdCLHVCQUFPO0FBQ3ZCLFlBQU0sS0FBSztBQUNYLFVBQUksR0FBRyxhQUFhLE1BQU07QUFDdEIsZUFBTztBQUFBLE1BQ1gsT0FBTztBQUNILGNBQU0sSUFBSSxNQUFNLDJCQUEyQixHQUFHLFdBQVc7QUFBQSxNQUM3RDtBQUFBLElBQ0osT0FBTztBQUNILFlBQU0sSUFBSSxNQUFNLHNCQUFzQixNQUFNO0FBQUEsSUFDaEQ7QUFBQSxFQUNKLE9BQU87QUFDSCxXQUFPLE1BQU0sSUFBSSxNQUFNLE9BQU8sTUFBTSxFQUFFO0FBQUEsRUFDMUM7QUFDSjtBQUVPLElBQU0sT0FBTyxJQUFJLGlCQUFtQztBQUV2RCxNQUFJLFFBQWtCLENBQUM7QUFDdkIsV0FBUyxJQUFJLEdBQUcsSUFBSSxhQUFhLFFBQVEsSUFBSSxHQUFHLEtBQUs7QUFDakQsWUFBUSxNQUFNLE9BQU8sYUFBYSxDQUFDLEVBQUUsTUFBTSxHQUFHLENBQUM7QUFBQSxFQUNuRDtBQUVBLFFBQU0sV0FBVyxDQUFDO0FBQ2xCLFdBQVMsSUFBSSxHQUFHLElBQUksTUFBTSxRQUFRLElBQUksR0FBRyxLQUFLO0FBQzFDLFVBQU0sT0FBTyxNQUFNLENBQUM7QUFHcEIsUUFBSSxDQUFDLFFBQVEsU0FBUztBQUFLO0FBQUE7QUFFdEIsZUFBUyxLQUFLLElBQUk7QUFBQSxFQUMzQjtBQUVBLE1BQUksTUFBTSxDQUFDLE1BQU07QUFBSSxhQUFTLFFBQVEsRUFBRTtBQUV4QyxTQUFPLFNBQVMsS0FBSyxHQUFHO0FBQzVCO0FBRU8sSUFBTSxtQkFBbUIsWUFBNEI7QUFDeEQsUUFBTSxXQUFPLHdEQUFhLHdCQUFPLE9BQVUsd0RBQWlCLENBQUM7QUFDN0QsTUFBSSxDQUFDLE1BQU07QUFDUCxXQUFPLFVBQU0sMkRBQWdCLHdCQUFPLENBQVE7QUFBQSxFQUNoRDtBQUNBLFNBQU87QUFDWDtBQUVPLElBQU0sb0JBQW9CLFlBQTRCO0FBQ3pELFFBQU0sV0FBTyx5REFBYyx3QkFBTyxPQUFVLHlEQUFrQixDQUFDO0FBQy9ELE1BQUksQ0FBQyxNQUFNO0FBQ1AsV0FBTyxVQUFNLDREQUFpQix3QkFBTyxDQUFRO0FBQUEsRUFDakQ7QUFDQSxTQUFPO0FBQ1g7QUFVQSxJQUFNLG9CQUFvQjtBQUVuQixTQUFTLGdCQUFnQixhQUErQjtBQWxJL0Q7QUFtSUksVUFBTyx1QkFBWSxNQUFNLGlCQUFpQixNQUFuQyxtQkFBc0MsSUFBSSxDQUFDLFFBQVEsSUFBSSxLQUFLLE9BQTVELFlBQWtFLENBQUM7QUFDOUU7QUFFTyxTQUFTLHNCQUFzQixNQUFxQztBQUV2RSxRQUFNLGFBQWEsS0FBSyxNQUFNLHVCQUF1QixTQUFTO0FBQzlELE1BQUksZUFBZSxNQUFNO0FBQ3JCLFdBQU87QUFBQSxFQUNYO0FBRUEsUUFBTSxjQUFjLFdBQVcsQ0FBQztBQUNoQyxRQUFNLGFBQWEsV0FBVyxDQUFDO0FBRy9CLFFBQU0sZUFBZSxXQUFXLENBQUM7QUFDakMsUUFBTSxTQUFTO0FBR2YsTUFBSSxPQUFPLFdBQVcsQ0FBQyxFQUFFLEtBQUs7QUFJOUIsUUFBTSxpQkFBaUIsS0FBSyxNQUFNLHVCQUF1QixjQUFjO0FBQ3ZFLFFBQU0sWUFBWSxtQkFBbUIsT0FBTyxlQUFlLENBQUMsSUFBSTtBQUVoRSxNQUFJLGNBQWMsSUFBSTtBQUNsQixXQUFPLEtBQUssUUFBUSx1QkFBdUIsZ0JBQWdCLEVBQUUsRUFBRSxLQUFLO0FBQUEsRUFDeEU7QUFDQSxTQUFPLEVBQUUsYUFBYSxZQUFZLFFBQVEsTUFBTSxVQUFVO0FBQzlEO0FBV08sU0FBUyxtQkFBbUIsaUJBQWlDO0FBc0JoRSxRQUFNLGFBQ0Y7QUFBQSxJQUNJO0FBQUE7QUFBQSxJQUNVO0FBQUE7QUFBQTtBQUFBLElBQ0Q7QUFBQTtBQUFBLElBQ0M7QUFBQTtBQUFBLElBQ1Y7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBO0FBQUEsSUFDQTtBQUFBO0FBQUEsRUFDSixFQUVDLElBQUksQ0FBQyxRQUFTLGVBQWUsU0FBUyxJQUFJLFNBQVMsR0FBSSxFQUN2RCxLQUFLLEVBQUU7QUFDWixTQUFPLElBQUksT0FBTyxZQUFZLGdCQUFnQixLQUFLO0FBQ3ZEOzs7QUUxTUEsSUFBTSxtQkFBbUIsQ0FBQztBQVduQixTQUFTLFNBQVMsT0FBTyxPQUFPO0FBQ3RDLFNBQU87QUFBQSxJQUNOLFdBQVcsU0FBUyxPQUFPLEtBQUssRUFBRTtBQUFBLEVBQ25DO0FBQ0Q7QUFXTyxTQUFTLFNBQVMsT0FBTyxRQUFRLE1BQU07QUFFN0MsTUFBSTtBQUVKLFFBQU0sY0FBYyxvQkFBSSxJQUFJO0FBSTVCLFdBQVMsSUFBSSxXQUFXO0FBQ3ZCLFFBQUksZUFBZSxPQUFPLFNBQVMsR0FBRztBQUNyQyxjQUFRO0FBQ1IsVUFBSSxNQUFNO0FBRVQsY0FBTSxZQUFZLENBQUMsaUJBQWlCO0FBQ3BDLG1CQUFXLGNBQWMsYUFBYTtBQUNyQyxxQkFBVyxDQUFDLEVBQUU7QUFDZCwyQkFBaUIsS0FBSyxZQUFZLEtBQUs7QUFBQSxRQUN4QztBQUNBLFlBQUksV0FBVztBQUNkLG1CQUFTLElBQUksR0FBRyxJQUFJLGlCQUFpQixRQUFRLEtBQUssR0FBRztBQUNwRCw2QkFBaUIsQ0FBQyxFQUFFLENBQUMsRUFBRSxpQkFBaUIsSUFBSSxDQUFDLENBQUM7QUFBQSxVQUMvQztBQUNBLDJCQUFpQixTQUFTO0FBQUEsUUFDM0I7QUFBQSxNQUNEO0FBQUEsSUFDRDtBQUFBLEVBQ0Q7QUFNQSxXQUFTQyxRQUFPLElBQUk7QUFDbkIsUUFBSSxHQUFHLEtBQUssQ0FBQztBQUFBLEVBQ2Q7QUFPQSxXQUFTQyxXQUFVQyxNQUFLLGFBQWEsTUFBTTtBQUUxQyxVQUFNLGFBQWEsQ0FBQ0EsTUFBSyxVQUFVO0FBQ25DLGdCQUFZLElBQUksVUFBVTtBQUMxQixRQUFJLFlBQVksU0FBUyxHQUFHO0FBQzNCLGFBQU8sTUFBTSxLQUFLRixPQUFNLEtBQUs7QUFBQSxJQUM5QjtBQUNBLElBQUFFLEtBQUksS0FBSztBQUNULFdBQU8sTUFBTTtBQUNaLGtCQUFZLE9BQU8sVUFBVTtBQUM3QixVQUFJLFlBQVksU0FBUyxLQUFLLE1BQU07QUFDbkMsYUFBSztBQUNMLGVBQU87QUFBQSxNQUNSO0FBQUEsSUFDRDtBQUFBLEVBQ0Q7QUFDQSxTQUFPLEVBQUUsS0FBSyxRQUFBRixTQUFRLFdBQUFDLFdBQVU7QUFDakM7QUFzQ08sU0FBUyxRQUFRLFFBQVEsSUFBSSxlQUFlO0FBQ2xELFFBQU0sU0FBUyxDQUFDLE1BQU0sUUFBUSxNQUFNO0FBRXBDLFFBQU0sZUFBZSxTQUFTLENBQUMsTUFBTSxJQUFJO0FBQ3pDLE1BQUksQ0FBQyxhQUFhLE1BQU0sT0FBTyxHQUFHO0FBQ2pDLFVBQU0sSUFBSSxNQUFNLHNEQUFzRDtBQUFBLEVBQ3ZFO0FBQ0EsUUFBTSxPQUFPLEdBQUcsU0FBUztBQUN6QixTQUFPLFNBQVMsZUFBZSxDQUFDLEtBQUtELFlBQVc7QUFDL0MsUUFBSSxVQUFVO0FBQ2QsVUFBTSxTQUFTLENBQUM7QUFDaEIsUUFBSSxVQUFVO0FBQ2QsUUFBSSxVQUFVO0FBQ2QsVUFBTSxPQUFPLE1BQU07QUFDbEIsVUFBSSxTQUFTO0FBQ1o7QUFBQSxNQUNEO0FBQ0EsY0FBUTtBQUNSLFlBQU0sU0FBUyxHQUFHLFNBQVMsT0FBTyxDQUFDLElBQUksUUFBUSxLQUFLQSxPQUFNO0FBQzFELFVBQUksTUFBTTtBQUNULFlBQUksTUFBTTtBQUFBLE1BQ1gsT0FBTztBQUNOLGtCQUFVLFlBQVksTUFBTSxJQUFJLFNBQVM7QUFBQSxNQUMxQztBQUFBLElBQ0Q7QUFDQSxVQUFNLGdCQUFnQixhQUFhO0FBQUEsTUFBSSxDQUFDLE9BQU8sTUFDOUM7QUFBQSxRQUNDO0FBQUEsUUFDQSxDQUFDLFVBQVU7QUFDVixpQkFBTyxDQUFDLElBQUk7QUFDWixxQkFBVyxFQUFFLEtBQUs7QUFDbEIsY0FBSSxTQUFTO0FBQ1osaUJBQUs7QUFBQSxVQUNOO0FBQUEsUUFDRDtBQUFBLFFBQ0EsTUFBTTtBQUNMLHFCQUFXLEtBQUs7QUFBQSxRQUNqQjtBQUFBLE1BQ0Q7QUFBQSxJQUNEO0FBQ0EsY0FBVTtBQUNWLFNBQUs7QUFDTCxXQUFPLFNBQVMsT0FBTztBQUN0QixjQUFRLGFBQWE7QUFDckIsY0FBUTtBQUlSLGdCQUFVO0FBQUEsSUFDWDtBQUFBLEVBQ0QsQ0FBQztBQUNGOzs7QUN2SU8sSUFBTSxrQkFBZ0Q7QUFBQTtBQUFBLEVBRXpELGlCQUFpQjtBQUFBLElBQ2IsU0FBUztBQUFBLElBQ1QsTUFBTTtBQUFBLElBQ04sUUFBUTtBQUFBLElBQ1IsS0FBSztBQUFBLElBQ0wsUUFBUTtBQUFBLElBQ1IsTUFBTTtBQUFBLEVBQ1Y7QUFBQSxFQUNBLGlCQUFpQjtBQUFBLEVBQ2pCLG1CQUFtQjtBQUFBLEVBQ25CLHFCQUFxQjtBQUFBLEVBQ3JCLGVBQWU7QUFBQSxFQUNmLGdCQUFnQjtBQUFBLEVBQ2hCLHFCQUFxQjtBQUFBLEVBQ3JCLGtCQUFrQjtBQUFBLEVBQ2xCLGlCQUFpQjtBQUFBLEVBQ2pCLDhCQUE4QjtBQUFBO0FBQUE7QUFBQSxJQUcxQixlQUFlO0FBQUEsSUFDZixnQkFBZ0I7QUFBQSxJQUNoQixrQkFBa0I7QUFBQSxJQUNsQixvQkFBb0I7QUFBQSxJQUNwQixjQUFjO0FBQUEsSUFDZCxlQUFlO0FBQUEsSUFDZixvQkFBb0I7QUFBQSxJQUNwQixpQkFBaUI7QUFBQSxJQUNqQixnQkFBZ0IsbUJBQW1CLHVCQUF1QjtBQUFBLEVBQzlEO0FBQ0o7QUFFTyxJQUFNLHdCQUFOLE1BQXdEO0FBQUEsRUFDM0QsWUFBNEIsU0FBdUM7QUFBdkM7QUFBQSxFQUF3QztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQVUxRCxjQUFjLEdBQXFCO0FBQ3pDLFVBQU0sRUFBRSxnQkFBZ0IsSUFBSSxLQUFLO0FBQ2pDLFlBQVEsR0FBRztBQUFBLE1BQ1AsS0FBSyxnQkFBZ0I7QUFDakI7QUFBQSxNQUNKLEtBQUssZ0JBQWdCO0FBQ2pCO0FBQUEsTUFDSixLQUFLLGdCQUFnQjtBQUNqQjtBQUFBLE1BQ0osS0FBSyxnQkFBZ0I7QUFDakI7QUFBQSxNQUNKLEtBQUssZ0JBQWdCO0FBQ2pCO0FBQUEsTUFDSjtBQUNJO0FBQUEsSUFDUjtBQUFBLEVBQ0o7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxFQVFPLFlBQVksTUFBMkI7QUFDMUMsVUFBTSxFQUFFLDZCQUE2QixJQUFJLEtBQUs7QUFNOUMsUUFBSTtBQUNKLFFBQUk7QUFDSixRQUFJLFlBQTJCO0FBQy9CLFFBQUksZ0JBQStCO0FBQ25DLFFBQUksVUFBeUI7QUFDN0IsUUFBSSxXQUEwQjtBQUM5QixRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGNBQTZCO0FBQ2pDLFFBQUksaUJBQXlCO0FBQzdCLFFBQUksWUFBb0I7QUFLeEIsUUFBSSxlQUFlO0FBRW5CLFVBQU0sVUFBVTtBQUNoQixRQUFJLE9BQU87QUFDWCxPQUFHO0FBRUMsZ0JBQVU7QUFFVixZQUFNLGlCQUFpQixLQUFLO0FBQUEsUUFDeEIsNkJBQTZCO0FBQUEsTUFDakM7QUFDQSxVQUFJLG1CQUFtQixNQUFNO0FBQ3pCLG9CQUFZLGVBQWUsQ0FBQztBQUM1QixlQUFPLEtBQ0YsUUFBUSw2QkFBNkIsZ0JBQWdCLEVBQUUsRUFDdkQsS0FBSztBQUNWLGtCQUFVO0FBQUEsTUFDZDtBQUVBLFlBQU0sZ0JBQWdCLEtBQUs7QUFBQSxRQUN2Qiw2QkFBNkI7QUFBQSxNQUNqQztBQUNBLFVBQUksa0JBQWtCLE1BQU07QUFDeEIsbUJBQVcsS0FBSyxjQUFjLGNBQWMsQ0FBQyxDQUFDO0FBQzlDLGVBQU8sS0FDRixRQUFRLDZCQUE2QixlQUFlLEVBQUUsRUFDdEQsS0FBSztBQUNWLGtCQUFVO0FBQUEsTUFDZDtBQUVBLFlBQU0sZ0JBQWdCLEtBQUs7QUFBQSxRQUN2Qiw2QkFBNkI7QUFBQSxNQUNqQztBQUNBLFVBQUksa0JBQWtCLE1BQU07QUFDeEIsbUJBQVcsT0FBTztBQUFBLFVBQ2QsY0FBYyxDQUFDO0FBQUEsVUFDZix1QkFBdUI7QUFBQSxRQUMzQjtBQUNBLGVBQU8sS0FDRixRQUFRLDZCQUE2QixlQUFlLEVBQUUsRUFDdEQsS0FBSztBQUNWLGtCQUFVO0FBQUEsTUFDZDtBQUVBLFlBQU0scUJBQXFCLEtBQUs7QUFBQSxRQUM1Qiw2QkFBNkI7QUFBQSxNQUNqQztBQUNBLFVBQUksdUJBQXVCLE1BQU07QUFDN0Isd0JBQWdCLE9BQU87QUFBQSxVQUNuQixtQkFBbUIsQ0FBQztBQUFBLFVBQ3BCLHVCQUF1QjtBQUFBLFFBQzNCO0FBQ0EsZUFBTyxLQUNGO0FBQUEsVUFDRyw2QkFBNkI7QUFBQSxVQUM3QjtBQUFBLFFBQ0osRUFDQyxLQUFLO0FBQ1Ysa0JBQVU7QUFBQSxNQUNkO0FBRUEsWUFBTSxlQUFlLEtBQUs7QUFBQSxRQUN0Qiw2QkFBNkI7QUFBQSxNQUNqQztBQUNBLFVBQUksaUJBQWlCLE1BQU07QUFDdkIsa0JBQVUsT0FBTztBQUFBLFVBQ2IsYUFBYSxDQUFDO0FBQUEsVUFDZCx1QkFBdUI7QUFBQSxRQUMzQjtBQUNBLGVBQU8sS0FDRixRQUFRLDZCQUE2QixjQUFjLEVBQUUsRUFDckQsS0FBSztBQUNWLGtCQUFVO0FBQUEsTUFDZDtBQUVBLFlBQU0scUJBQXFCLEtBQUs7QUFBQSxRQUM1Qiw2QkFBNkI7QUFBQSxNQUNqQztBQUNBLFVBQUksdUJBQXVCLE1BQU07QUFDN0Isd0JBQWdCLE9BQU87QUFBQSxVQUNuQixtQkFBbUIsQ0FBQztBQUFBLFVBQ3BCLHVCQUF1QjtBQUFBLFFBQzNCO0FBQ0EsZUFBTyxLQUNGO0FBQUEsVUFDRyw2QkFBNkI7QUFBQSxVQUM3QjtBQUFBLFFBQ0osRUFDQyxLQUFLO0FBQ1Ysa0JBQVU7QUFBQSxNQUNkO0FBRUEsWUFBTSxpQkFBaUIsS0FBSztBQUFBLFFBQ3hCLDZCQUE2QjtBQUFBLE1BQ2pDO0FBQ0EsVUFBSSxtQkFBbUIsTUFBTTtBQUN6QixvQkFBWSxPQUFPO0FBQUEsVUFDZixlQUFlLENBQUM7QUFBQSxVQUNoQix1QkFBdUI7QUFBQSxRQUMzQjtBQUNBLGVBQU8sS0FDRixRQUFRLDZCQUE2QixnQkFBZ0IsRUFBRSxFQUN2RCxLQUFLO0FBQ1Ysa0JBQVU7QUFBQSxNQUNkO0FBRUEsWUFBTSxtQkFBbUIsS0FBSztBQUFBLFFBQzFCLDZCQUE2QjtBQUFBLE1BQ2pDO0FBQ0EsVUFBSSxxQkFBcUIsTUFBTTtBQUMzQixzQkFBYyxPQUFPO0FBQUEsVUFDakIsaUJBQWlCLENBQUM7QUFBQSxVQUNsQix1QkFBdUI7QUFBQSxRQUMzQjtBQUNBLGVBQU8sS0FDRixRQUFRLDZCQUE2QixrQkFBa0IsRUFBRSxFQUN6RCxLQUFLO0FBQ1Ysa0JBQVU7QUFBQSxNQUNkO0FBRUEsWUFBTSxrQkFBa0IsS0FBSztBQUFBLFFBQ3pCLDZCQUE2QjtBQUFBLE1BQ2pDO0FBQ0EsVUFBSSxvQkFBb0IsTUFBTTtBQUkxQix5QkFBaUIsZ0JBQWdCLENBQUMsRUFBRSxLQUFLO0FBQ3pDLGVBQU8sS0FDRixRQUFRLDZCQUE2QixpQkFBaUIsRUFBRSxFQUN4RCxLQUFLO0FBQ1Ysa0JBQVU7QUFBQSxNQUNkO0FBSUEsWUFBTSxZQUFZLEtBQUssTUFBTSx1QkFBdUIsZUFBZTtBQUNuRSxVQUFJLGFBQWEsTUFBTTtBQUNuQixlQUFPLEtBQ0YsUUFBUSx1QkFBdUIsaUJBQWlCLEVBQUUsRUFDbEQsS0FBSztBQUNWLGtCQUFVO0FBQ1YsY0FBTSxVQUFVLFVBQVUsQ0FBQyxFQUFFLEtBQUs7QUFFbEMsdUJBQ0ksYUFBYSxTQUFTLElBQ2hCLENBQUMsU0FBUyxZQUFZLEVBQUUsS0FBSyxHQUFHLElBQ2hDO0FBQUEsTUFDZDtBQUVBO0FBQUEsSUFDSixTQUFTLFdBQVcsUUFBUTtBQU01QixRQUFJLGFBQWEsU0FBUztBQUFHLGNBQVEsTUFBTTtBQUczQyxXQUFPO0FBQUEsTUFDSCxhQUFhO0FBQUEsTUFDYjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLGdCQUFnQixJQUFJO0FBQUEsSUFDOUI7QUFBQSxFQUNKO0FBQ0o7OztBQzlTTyxJQUFNLG1CQUFtQjtBQUFBO0FBQUEsRUFFNUIsaUJBQWlCO0FBQUEsSUFDYixTQUFTO0FBQUEsSUFDVCxNQUFNO0FBQUEsSUFDTixRQUFRO0FBQUEsSUFDUixLQUFLO0FBQUEsSUFDTCxRQUFRO0FBQUEsSUFDUixNQUFNO0FBQUEsRUFDVjtBQUFBLEVBQ0EsaUJBQWlCO0FBQUEsRUFDakIsbUJBQW1CO0FBQUEsRUFDbkIscUJBQXFCO0FBQUEsRUFDckIsZUFBZTtBQUFBLEVBQ2YsZ0JBQWdCO0FBQUEsRUFDaEIscUJBQXFCO0FBQUEsRUFDckIsa0JBQWtCO0FBQUEsRUFDbEIsaUJBQWlCO0FBQUEsRUFDakIsOEJBQThCO0FBQUEsSUFDMUIsZUFBZTtBQUFBLE1BQ1g7QUFBQSxJQUNKO0FBQUEsSUFDQSxnQkFBZ0IsbUJBQW1CLDhCQUE4QjtBQUFBLElBQ2pFLGtCQUFrQixtQkFBbUIsZ0NBQWdDO0FBQUEsSUFDckUsb0JBQW9CO0FBQUEsTUFDaEI7QUFBQSxJQUNKO0FBQUEsSUFDQSxjQUFjLG1CQUFtQiw0QkFBNEI7QUFBQSxJQUM3RCxlQUFlLG1CQUFtQixtQ0FBbUM7QUFBQSxJQUNyRSxvQkFBb0I7QUFBQSxNQUNoQjtBQUFBLElBQ0o7QUFBQSxJQUNBLGlCQUFpQixtQkFBbUIsNkJBQTZCO0FBQUEsSUFDakUsZ0JBQWdCLG1CQUFtQix1QkFBdUI7QUFBQSxFQUM5RDtBQUNKO0FBTU8sSUFBTSx5QkFBTixjQUFxQyxzQkFBc0I7QUFBQSxFQUM5RCxjQUFjO0FBQ1YsVUFBTSxnQkFBZ0I7QUFBQSxFQUMxQjtBQUFBLEVBRVUsY0FBYyxHQUFxQjtBQUN6QyxZQUFRLEdBQUc7QUFBQSxNQUNQLEtBQUs7QUFDRDtBQUFBLE1BQ0osS0FBSztBQUNEO0FBQUEsTUFDSixLQUFLO0FBQ0Q7QUFBQSxNQUNKLEtBQUs7QUFDRDtBQUFBLE1BQ0osS0FBSztBQUNEO0FBQUEsTUFDSjtBQUNJO0FBQUEsSUFDUjtBQUFBLEVBQ0o7QUFDSjs7O0FDaEJPLElBQU0saUJBQWlCLElBQUk7QUFBQSxFQUM5QjtBQUNKO0FBRU8sSUFBTSxnQkFBc0Q7QUFBQSxFQUMvRCxPQUFPLElBQUksc0JBQXNCLGVBQWU7QUFBQSxFQUNoRCxVQUFVLElBQUksdUJBQXVCO0FBQ3pDOzs7QUN6QkEsSUFBcUIsUUFBckIsTUFBMEQ7QUFBQSxFQWlCdEQsWUFBWSxRQUE2QjtBQVZ6QyxTQUFRLGdCQUFnQyxDQUFDO0FBRXpDLFNBQVEsUUFBbUI7QUFBQSxNQUN2QixNQUFNLENBQUM7QUFBQSxJQUNYO0FBT0ksU0FBSyxTQUFTO0FBRWQsU0FBSyxTQUFTLFNBQVMsS0FBSyxLQUFLO0FBRWpDLFNBQUssY0FBYztBQUFBLE1BQ2YsS0FBSyxPQUFPLFVBQVUsQ0FBQyxVQUFVO0FBQzdCLGFBQUssUUFBUTtBQUFBLE1BQ2pCLENBQUM7QUFBQSxJQUNMO0FBRUEsU0FBSyxjQUFjO0FBQUEsTUFDZixRQUFRLEtBQUssT0FBTyxTQUFVLENBQUMsYUFBYTtBQWpFeEQ7QUFrRWdCLGdCQUFPLGNBQVMsU0FBVCxtQkFBZTtBQUFBLE1BQzFCLENBQUMsRUFBRSxVQUFVLE1BQU07QUFuRS9CO0FBb0VnQixZQUFJLFFBQU8sVUFBSyxPQUFPLFlBQVosbUJBQXFCO0FBQ2hDLFlBQUksTUFBTTtBQUNOLGVBQUssY0FBYyxJQUFJO0FBQUEsUUFDM0IsT0FBTztBQUNILGVBQUssV0FBVztBQUFBLFFBQ3BCO0FBQUEsTUFDSixDQUFDO0FBQUEsSUFDTDtBQUVBLFNBQUssWUFBWSxLQUFLLE9BQU87QUFFN0IsU0FBSyxPQUFPO0FBQUEsTUFDUixPQUFPLElBQUksY0FBYztBQUFBLFFBQ3JCO0FBQUEsUUFDQSxDQUFDLE1BQWEsU0FBaUIsVUFBMEI7QUFsRnpFO0FBbUZvQixjQUNJLEtBQUssY0FBYyxRQUNuQixRQUFRLEtBQUssT0FBTyxRQUFTLE1BQy9CO0FBQ0UsZ0JBQUksUUFBUTtBQUFBLGNBQ1IsS0FBSyxPQUFPLFlBQVksRUFBRTtBQUFBLGNBQzFCO0FBQUEsY0FDQTtBQUFBLGNBQ0E7QUFBQSxZQUNKO0FBQ0EsaUJBQUssT0FBTyxPQUFPLENBQUMsVUFBVTtBQUMxQixvQkFBTSxPQUFPO0FBQ2IscUJBQU87QUFBQSxZQUNYLENBQUM7QUFHRCxpQkFBSSxnQkFBSyxPQUFPLFlBQVosbUJBQXFCLFNBQXJCLG1CQUEyQixXQUFXO0FBQ3RDLGtCQUFJLE9BQU8sTUFBTTtBQUFBLGdCQUNiLENBQUMsU0FBTTtBQXJHdkMsc0JBQUFHLEtBQUFDO0FBc0dvQyw4QkFBSyxhQUNMLEtBQUssZ0JBQ0RBLE9BQUFELE1BQUEsS0FBSyxPQUFPLFlBQVosZ0JBQUFBLElBQXFCLFNBQXJCLGdCQUFBQyxJQUEyQjtBQUFBO0FBQUEsY0FDdkM7QUFDQSxrQkFBSSxNQUFNO0FBQ04scUJBQUssT0FBTyxRQUFRLEtBQUssSUFBSTtBQUFBLGNBQ2pDO0FBQUEsWUFDSjtBQUFBLFVBQ0o7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUFBLElBQ0o7QUFBQSxFQUNKO0FBQUEsRUFqRUEsT0FBYyxnQkFBZ0IsUUFBb0I7QUFDOUMsV0FBTyxjQUFjLE1BQU07QUFBQSxFQUMvQjtBQUFBLEVBaUVPLGNBQWMsTUFBYTtBQUM5QixRQUFJLEtBQUssYUFBYSxNQUFNO0FBQ3hCLFdBQUssT0FBTyxJQUFJLE1BQU0sV0FBVyxJQUFJLEVBQUUsS0FBSyxDQUFDLE1BQU07QUFDL0MsWUFBSSxRQUFRO0FBQUEsVUFDUixLQUFLLE9BQU8sWUFBWSxFQUFFO0FBQUEsVUFDMUI7QUFBQSxVQUNBO0FBQUEsVUFDQSxLQUFLLE9BQU8sSUFBSSxjQUFjLGFBQWEsSUFBSTtBQUFBLFFBQ25EO0FBQ0EsYUFBSyxPQUFPLE9BQU8sT0FBTztBQUFBLFVBQ3RCLE1BQU07QUFBQSxRQUNWLEVBQUU7QUFBQSxNQUNOLENBQUM7QUFBQSxJQUNMLE9BQU87QUFDSCxXQUFLLE9BQU8sT0FBTyxPQUFPO0FBQUEsUUFDdEI7QUFBQSxRQUNBLE1BQU0sQ0FBQztBQUFBLE1BQ1gsRUFBRTtBQUFBLElBQ047QUFBQSxFQUNKO0FBQUEsRUFFTyxhQUFhO0FBQ2hCLFNBQUssT0FBTyxPQUFPLE9BQU87QUFBQSxNQUN0QixNQUFNLENBQUM7QUFBQSxJQUNYLEVBQUU7QUFBQSxFQUNOO0FBQUEsRUFFTyxVQUFVO0FBQ2IsYUFBUyxTQUFTLEtBQUssZUFBZTtBQUNsQyxZQUFNO0FBQUEsSUFDVjtBQUFBLEVBQ0o7QUFDSjtBQUVPLFNBQVMsYUFDWixRQUNBLE1BQ0EsU0FDQSxVQUNVO0FBM0pkO0FBNEpJLE1BQUksQ0FBQyxXQUFXLENBQUMsVUFBVTtBQUN2QixXQUFPLENBQUM7QUFBQSxFQUNaO0FBRUEsTUFBSSxRQUFrQyxDQUFDO0FBQ3ZDLFFBQU0sUUFBUSxRQUFRLE1BQU0sSUFBSTtBQUNoQyxXQUFTLGNBQWMsU0FBUyxhQUFhLENBQUMsR0FBRztBQUM3QyxRQUFJLFdBQVcsTUFBTTtBQUNqQixVQUFJLFNBQVMsV0FBVyxTQUFTLE1BQU07QUFDdkMsVUFBSSxPQUFPLE1BQU0sTUFBTTtBQUV2QixZQUFNLGFBQWEsc0JBQXNCLElBQUk7QUFDN0MsVUFBSSxDQUFDLFlBQVk7QUFDYjtBQUFBLE1BQ0o7QUFDQSxVQUFJLFNBQVMsY0FBYyxNQUFNLEVBQUUsWUFBWSxXQUFXLElBQUk7QUFFOUQsVUFBSSxDQUFDLFFBQVEsUUFBUSxJQUFJLE9BQU8sVUFBVSxNQUFNLEdBQUc7QUFFbkQsWUFBTSxhQUFhO0FBQ25CLFVBQUksT0FBaUI7QUFBQSxRQUNqQixNQUFNO0FBQUEsUUFDTixNQUFNLEtBQUs7QUFBQSxRQUNYLFVBQVUsS0FBSztBQUFBLFFBQ2YsTUFBTSxPQUFPO0FBQUEsUUFDYixRQUFRLFdBQVc7QUFBQSxRQUNuQixXQUFXLFdBQVc7QUFBQSxRQUN0QixTQUFTLFdBQVcsUUFBUSxNQUFNLFdBQVcsUUFBUTtBQUFBLFFBQ3JELGFBQWEsT0FBTztBQUFBLFFBQ3BCLE9BQU0sa0JBQU8sYUFBUCxtQkFBaUIsT0FBTyxnQkFBeEIsWUFBdUM7QUFBQSxRQUM3QyxNQUFLLGtCQUFPLFlBQVAsbUJBQWdCLE9BQU8sZ0JBQXZCLFlBQXNDO0FBQUEsUUFDM0MsVUFBUyxrQkFBTyxnQkFBUCxtQkFBb0IsT0FBTyxnQkFBM0IsWUFBMEM7QUFBQSxRQUNuRCxZQUFXLGtCQUFPLGtCQUFQLG1CQUFzQixPQUFPLGdCQUE3QixZQUE0QztBQUFBLFFBQ3ZELFlBQVcsa0JBQU8sa0JBQVAsbUJBQXNCLE9BQU8sZ0JBQTdCLFlBQTRDO0FBQUEsUUFDdkQsUUFBTyxrQkFBTyxjQUFQLG1CQUFrQixPQUFPLGdCQUF6QixZQUF3QztBQUFBLFFBQy9DLFVBQVUsT0FBTztBQUFBLFFBQ2pCLFlBQVksT0FBTztBQUFBLFFBQ25CLFVBQVUsV0FBVyxTQUFTLFFBQVEsSUFBSTtBQUFBLFFBQzFDLFFBQVEsV0FBVyxLQUFLLElBQUksU0FBUyxNQUFNO0FBQUEsUUFDM0MsTUFBTSxPQUFPO0FBQUEsUUFDYixNQUFNO0FBQUEsTUFDVjtBQUVBLFlBQU0sTUFBTSxJQUFJO0FBQUEsSUFDcEI7QUFBQSxFQUNKO0FBRUEsU0FBTyxPQUFPLE9BQU8sS0FBSztBQUM5Qjs7O0FDMU1BLElBQUFDLG1CQUFrRDtBQW1DbEQsSUFBcUIsb0JBQXJCLGNBQThDLGtDQUFpQjtBQUFBLEVBZ0MzRCxZQUFZLFFBQTZCQyxXQUFvQjtBQUN6RCxVQUFNLE9BQU8sS0FBSyxNQUFNO0FBZTVCLFNBQU8saUJBQWlCLENBQ3BCLGFBQ0EsWUFBcUIsVUFDcEI7QUFDRCx3QkFBaUIsU0FBUyxPQUFPLENBQUNBLGNBQWE7QUFDM0MsYUFBSyxZQUFZLEVBQUUsR0FBR0EsV0FBVSxHQUFHLFlBQVk7QUFDL0MsWUFBSSxXQUFXO0FBQ1gsZUFBSyxRQUFRO0FBQUEsUUFDakI7QUFDQSxlQUFPLEtBQUs7QUFBQSxNQUNoQixDQUFDO0FBQUEsSUFDTDtBQXpCSSxTQUFLLFNBQVM7QUFDZCxTQUFLLFlBQVksRUFBRSxHQUFHLGtCQUFpQixrQkFBa0IsR0FBR0EsVUFBUztBQUNyRSxzQkFBaUIsU0FBUyxJQUFJLEtBQUssU0FBUztBQUM1QyxTQUFLLGNBQWMsa0JBQWlCLFNBQVMsVUFBVSxDQUFDQSxjQUFhO0FBMUU3RTtBQTJFWSxXQUFLLE9BQU8sU0FBU0EsU0FBUTtBQUM3QixXQUFLLFlBQVlBO0FBQ2pCLGlCQUFLLE9BQU8sVUFBWixtQkFBbUI7QUFBQSxJQUN2QixDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRU8sY0FBd0I7QUFDM0IsV0FBTyxLQUFLO0FBQUEsRUFDaEI7QUFBQSxFQWVPLFNBQVM7QUFDWixTQUFLLFlBQVk7QUFBQSxFQUNyQjtBQUFBLEVBRU8sVUFBVTtBQUNiLFVBQU0sRUFBRSxZQUFZLElBQUk7QUFDeEIsZ0JBQVksTUFBTTtBQUVsQixRQUFJLHlCQUFRLFdBQVcsRUFDbEIsUUFBUSx5QkFBeUIsRUFDakMsVUFBVSxDQUFDLFdBQVc7QUFDbkIsYUFBTyxTQUFTLEtBQUssVUFBVSxpQkFBaUI7QUFDaEQsYUFBTyxTQUFTLENBQUMsVUFBVTtBQUN2QixhQUFLLGVBQWUsRUFBRSxtQkFBbUIsTUFBTSxDQUFDO0FBQUEsTUFDcEQsQ0FBQztBQUFBLElBQ0wsQ0FBQztBQUVYLFFBQUkseUJBQVEsV0FBVyxFQUNyQixRQUFRLG1CQUFtQixFQUMzQixRQUFRLDhHQUE4RyxFQUN0SCxVQUFVLENBQUMsV0FBVztBQUN0QixhQUFPLFNBQVMsS0FBSyxVQUFVLE1BQU07QUFDckMsYUFBTyxTQUFTLENBQUMsVUFBbUI7QUFDbkMsYUFBSyxlQUFlLEVBQUUsUUFBUSxNQUFNLENBQUM7QUFBQSxNQUN0QyxDQUFDO0FBQUEsSUFDRixDQUFDO0FBRUksUUFBSSx5QkFBUSxXQUFXLEVBQUUsV0FBVyxFQUFFLFFBQVEsY0FBYztBQUU1RCxRQUFJLHlCQUFRLFdBQVcsRUFDbEIsUUFBUSx5QkFBeUIsRUFDakMsVUFBVSxDQUFDLFdBQVc7QUFDbkIsYUFBTyxTQUFTLEtBQUssVUFBVSxxQkFBcUI7QUFDcEQsYUFBTyxTQUFTLENBQUMsVUFBVTtBQUN2QixhQUFLLGVBQWUsRUFBRSx1QkFBdUIsTUFBTSxDQUFDO0FBQUEsTUFDeEQsQ0FBQztBQUFBLElBQ0wsQ0FBQztBQUNMLFFBQUkseUJBQVEsV0FBVyxFQUNsQixRQUFRLG9CQUFvQixFQUM1QixVQUFVLENBQUMsV0FBVztBQUNuQixhQUFPLFNBQVMsS0FBSyxVQUFVLGlCQUFpQjtBQUNoRCxhQUFPLFNBQVMsQ0FBQyxVQUFVO0FBQ3ZCLGFBQUssZUFBZSxFQUFFLG1CQUFtQixNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQzFELENBQUM7QUFBQSxJQUNMLENBQUM7QUFFTCxRQUFJLEtBQUssVUFBVSxtQkFBbUI7QUFDbEMsVUFBSSx5QkFBUSxXQUFXLEVBQ2xCLFFBQVEsMkJBQTJCLEVBQ25DLFFBQVEsQ0FBQ0MsVUFBUztBQUNmLFFBQUFBLE1BQUssUUFBUSxNQUFNLFFBQVE7QUFDM0IsUUFBQUEsTUFBSyxlQUFlLG1CQUFtQjtBQUN2QyxRQUFBQSxNQUFLLFNBQVMsS0FBSyxVQUFVLFdBQVc7QUFDeEMsUUFBQUEsTUFBSyxTQUFTLENBQUMsVUFBVTtBQUNyQixlQUFLLGVBQWUsRUFBRSxhQUFhLE1BQU0sQ0FBQztBQUFBLFFBQzlDLENBQUM7QUFBQSxNQUNMLENBQUMsRUFDQSxlQUFlLENBQUMsV0FBVztBQUN4QixlQUFPLFFBQVEsTUFBTTtBQUNyQixlQUFPLFdBQVcsTUFBTTtBQUN4QixlQUFPLFFBQVEsTUFBTTtBQTlKekM7QUErSndCLHFCQUFLLE9BQU8sVUFBWixtQkFBbUI7QUFBQSxRQUN2QixDQUFDO0FBQUEsTUFDTCxDQUFDO0FBQUEsSUFDVDtBQUVBLFFBQUkseUJBQVEsV0FBVyxFQUFFLFdBQVcsRUFBRSxRQUFRLE1BQU07QUFDcEQsUUFBSSx5QkFBUSxXQUFXLEVBQ2xCLFFBQVEsc0JBQXNCLEVBQzlCO0FBQUEsTUFDRztBQUFBLElBQ0osRUFDQyxVQUFVLENBQUMsV0FBVztBQUNuQixhQUFPLFNBQVMsS0FBSyxVQUFVLGtCQUFrQjtBQUNqRCxhQUFPLFNBQVMsQ0FBQyxVQUFVO0FBQ3ZCLGFBQUssZUFBZSxFQUFFLG9CQUFvQixNQUFNLENBQUM7QUFBQSxNQUNyRCxDQUFDO0FBQUEsSUFDTCxDQUFDO0FBQ0wsUUFBSSx5QkFBUSxXQUFXLEVBQ2xCLFFBQVEsK0JBQStCLEVBQ3ZDLFVBQVUsQ0FBQyxXQUFXO0FBQ25CLGFBQU8sU0FBUyxLQUFLLFVBQVUsZ0JBQWdCO0FBQy9DLGFBQU8sU0FBUyxDQUFDLFVBQVU7QUFDdkIsYUFBSyxlQUFlLEVBQUUsa0JBQWtCLE1BQU0sQ0FBQztBQUFBLE1BQ25ELENBQUM7QUFBQSxJQUNMLENBQUM7QUFDTCxRQUFJLHlCQUFRLFdBQVcsRUFDbEIsUUFBUSxhQUFhLEVBQ3JCLFlBQVksQ0FBQyxhQUFhO0FBQ3ZCLGVBQVMsU0FBUyxNQUFNLFFBQVE7QUFDaEMsZUFBUyxXQUFXO0FBQUEsUUFDaEIsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLE1BQ2QsQ0FBQztBQUNELGVBQVMsU0FBUyxLQUFLLFVBQVUsVUFBVTtBQUMzQyxlQUFTLFNBQVMsQ0FBQyxVQUFrQjtBQUNqQyxhQUFLO0FBQUEsVUFDRCxFQUFFLFlBQVksTUFBb0I7QUFBQSxVQUNsQztBQUFBLFFBQ0o7QUFBQSxNQUNKLENBQUM7QUFBQSxJQUNMLENBQUM7QUFFTCxRQUFJLHlCQUFRLFdBQVcsRUFBRSxXQUFXLEVBQUUsUUFBUSxLQUFLO0FBQ25ELFFBQUkseUJBQVEsV0FBVyxFQUFFLFFBQVEsVUFBVSxFQUFFLFlBQVksQ0FBQyxhQUFhO0FBQ25FLGVBQVMsU0FBUyxNQUFNLFFBQVE7QUFDaEMsZUFBUyxXQUFXLEVBQUUsTUFBTSxPQUFPLENBQUM7QUFDcEMsY0FBSSxxRUFBNkIsR0FBRztBQUNoQyxpQkFBUyxXQUFXLEVBQUUsT0FBTyxhQUFhLENBQUM7QUFBQSxNQUMvQztBQUNBLGNBQUksc0VBQThCLEdBQUc7QUFDakMsaUJBQVMsV0FBVyxFQUFFLFFBQVEsY0FBYyxDQUFDO0FBQUEsTUFDakQ7QUFDQSxlQUFTLFdBQVcsRUFBRSxNQUFNLE9BQU8sQ0FBQztBQUNwQyxlQUFTLFNBQVMsS0FBSyxVQUFVLE9BQU87QUFDeEMsZUFBUyxTQUFTLENBQUMsVUFBa0I7QUFDakMsYUFBSyxlQUFlLEVBQUUsU0FBUyxNQUFxQixHQUFHLElBQUk7QUFBQSxNQUMvRCxDQUFDO0FBQUEsSUFDTCxDQUFDO0FBRUQsUUFBSSxLQUFLLFVBQVUsV0FBVyxRQUFRO0FBQ2xDLFVBQUksS0FBSyxVQUFVLFlBQVksUUFBUTtBQUNuQyxZQUFJLHlCQUFRLFdBQVcsRUFDbEIsUUFBUSxlQUFlLEVBQ3ZCLFFBQVEsc0NBQXNDLEVBQzlDLFFBQVEsQ0FBQ0EsVUFBUztBQUNmLFVBQUFBLE1BQUssUUFBUSxNQUFNLFFBQVE7QUFDM0IsVUFBQUEsTUFBSyxTQUFTLEtBQUssVUFBVSxPQUFPO0FBQ3BDLFVBQUFBLE1BQUssU0FBUyxDQUFDLFVBQVU7QUFDckIsaUJBQUssZUFBZSxFQUFFLFNBQVMsTUFBTSxDQUFDO0FBQUEsVUFDMUMsQ0FBQztBQUFBLFFBQ0wsQ0FBQztBQUFBLE1BQ1Q7QUFFQSxVQUFJLHlCQUFRLFdBQVcsRUFDbEIsUUFBUSxXQUFXLEVBQ25CLFlBQVksQ0FBQyxhQUFhO0FBQ3ZCLGlCQUFTLFNBQVMsTUFBTSxRQUFRO0FBQ2hDLGlCQUFTLFdBQVc7QUFBQSxVQUNoQixLQUFLO0FBQUEsVUFDTCxNQUFNO0FBQUEsVUFDTixPQUFPO0FBQUEsUUFDWCxDQUFDO0FBQ0QsaUJBQVMsU0FBUyxLQUFLLFVBQVUsUUFBUTtBQUN6QyxpQkFBUyxTQUFTLENBQUMsVUFBa0I7QUFDakMsZUFBSyxlQUFlLEVBQUUsVUFBVSxNQUFrQixDQUFDO0FBQUEsUUFDdkQsQ0FBQztBQUFBLE1BQ0wsQ0FBQztBQUVMLFlBQU0sZUFBZSxDQUFDLENBQUMsYUFBYSxLQUFLLEdBQUc7QUFFNUMsVUFBSSxVQUFVO0FBQ2QsVUFBSSxLQUFLLFVBQVUsYUFBYSxVQUFVO0FBQ3RDLGtCQUFVLDJCQUF1Qix5QkFBTyxFQUNuQyxTQUFTLElBQUksU0FBUyxFQUN0QixPQUFPLE9BQU8sV0FBTyx5QkFBTyxFQUFFLE9BQU8sT0FBTztBQUFBLE1BQ3JEO0FBQ0EsVUFBSSxLQUFLLFVBQVUsYUFBYSxXQUFXO0FBQ3ZDLGtCQUFVLDhEQUFtRCx5QkFBTyxFQUMvRCxTQUFTLElBQUksU0FBUyxFQUN0QixPQUFPLGtCQUFrQixtQkFBZSx5QkFBTyxFQUFFO0FBQUEsVUFDbEQ7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUNBLFVBQUkseUJBQVEsV0FBVyxFQUNsQixRQUFRLFlBQVksRUFDcEIsUUFBUSxPQUFPLEVBQ2YsWUFBWSxDQUFDLGFBQWE7QUFDdkIsaUJBQVMsU0FBUyxNQUFNLFFBQVE7QUFDaEMsaUJBQVMsV0FBVztBQUFBLFVBQ2hCLFFBQVE7QUFBQSxVQUNSLFNBQVM7QUFBQSxVQUNULFFBQVE7QUFBQSxRQUNaLENBQUM7QUFDRCxpQkFBUyxTQUFTLEtBQUssVUFBVSxTQUFTO0FBRTFDLGlCQUFTLFNBQVMsQ0FBQyxVQUFrQjtBQUNqQyxlQUFLO0FBQUEsWUFDRCxFQUFFLFdBQVcsTUFBbUI7QUFBQSxZQUNoQztBQUFBLFVBQ0o7QUFBQSxRQUNKLENBQUM7QUFBQSxNQUNMLENBQUM7QUFHTCxVQUFJLEtBQUssVUFBVSxhQUFhLFVBQVU7QUFDdEMsY0FBTSxjQUFjLElBQUkseUJBQVEsV0FBVyxFQUFFO0FBQUEsVUFDekM7QUFBQSxRQUNKO0FBQ0EsWUFBSSxjQUFjO0FBQ2Qsc0JBQVksWUFBWSxDQUFDQSxVQUFTO0FBQzlCLFlBQUFBLE1BQUssUUFBUSxNQUFNLFFBQVE7QUFDM0IsWUFBQUEsTUFBSyxRQUFRLE1BQU0sU0FBUztBQUM1QixZQUFBQSxNQUFLLGVBQWUsa0NBQWtDO0FBQ3RELFlBQUFBLE1BQUssU0FBUyxLQUFLLFVBQVUsV0FBVztBQUN4QyxZQUFBQSxNQUFLLFNBQVMsQ0FBQyxVQUFVO0FBQ3JCLG1CQUFLLGVBQWUsRUFBRSxhQUFhLE1BQU0sQ0FBQztBQUFBLFlBQzlDLENBQUM7QUFBQSxVQUNMLENBQUM7QUFBQSxRQUNMLE9BQU87QUFDSCxzQkFDSztBQUFBLFlBQ0csZUFBZSxDQUFDLGFBQWE7QUFDekIsb0JBQU0sUUFBUSxTQUFTLGNBQWMsTUFBTTtBQUMzQyxvQkFBTSxRQUFRLFdBQVc7QUFDekIsb0JBQU0sTUFBTSxRQUFRO0FBQ3BCLG9CQUFNLElBQUksU0FBUyxjQUFjLEdBQUc7QUFDcEMsZ0JBQUUsUUFBUSxXQUFXO0FBQ3JCLGdCQUFFLE9BQ0U7QUFDSixvQkFBTSxRQUFRLFNBQVMsY0FBYyxNQUFNO0FBQzNDLG9CQUFNO0FBQUEsZ0JBQ0Y7QUFBQSxjQUNKO0FBQ0Esb0JBQU0sTUFBTSxRQUFRO0FBQ3BCLHVCQUFTLE9BQU8sT0FBTyxHQUFHLEtBQUs7QUFBQSxZQUNuQyxDQUFDO0FBQUEsVUFDTCxFQUNDLFVBQVUsQ0FBQyxXQUFXO0FBQ25CLG1CQUFPLFFBQVEsYUFBYTtBQUM1QixtQkFBTyxRQUFRLE1BQU07QUFDakIsbUJBQUssUUFBUTtBQUFBLFlBQ2pCLENBQUM7QUFBQSxVQUNMLENBQUM7QUFBQSxRQUNUO0FBQUEsTUFDSjtBQUFBLElBQ0o7QUFFQSxRQUFJLHlCQUFRLFdBQVcsRUFBRSxVQUFVLENBQUMsV0FBVztBQUMzQyxhQUFPLGNBQWMsa0JBQWtCO0FBQ3ZDLGFBQU8sUUFBUSxNQUFNO0FBQ2pCLGFBQUssZUFBZSxrQkFBaUIsa0JBQWtCLElBQUk7QUFBQSxNQUMvRCxDQUFDO0FBQUEsSUFDTCxDQUFDO0FBQUEsRUFDTDtBQUNKO0FBeFNBLElBQXFCLG1CQUFyQjtBQUFxQixpQkFDRCxtQkFBNkI7QUFBQSxFQUN6QyxTQUFTO0FBQUEsRUFDVCxVQUFVO0FBQUEsRUFDVixXQUFXO0FBQUEsRUFDWCxtQkFBbUI7QUFBQSxFQUNuQixtQkFBbUI7QUFBQSxFQUNuQixtQkFBbUI7QUFBQSxFQUNuQixhQUFhO0FBQUEsRUFDYixrQkFBa0I7QUFBQSxFQUNsQixvQkFBb0I7QUFBQSxFQUNwQixTQUFTO0FBQUEsRUFDVCxZQUFZO0FBQUEsRUFDWixTQUFTO0FBQUEsRUFDVCxVQUFVO0FBQUEsRUFDVixhQUFhO0FBQUEsRUFDYixXQUFXO0FBQUEsRUFDWCx1QkFBdUI7QUFBQSxFQUN2QixZQUFZO0FBQUEsRUFDWixRQUFRO0FBQ1o7QUFwQmlCLGlCQXNCVixXQUErQjtBQUFBLEVBQ2xDLGtCQUFpQjtBQUNyQjs7O0FDMURHLElBQU0sV0FBVyxpQkFBaUI7Ozt1QkNFcEI7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQW1KQSxJQUFRLENBQUEsRUFBQyxLQUFLLE9BQUk7Ozs7Ozs7SUFHbEIsSUFBUSxDQUFBLEVBQUMsU0FBTTs7Ozs7Ozs7Ozs7SUEzQ1ZDLEtBQVEsQ0FBQSxFQUFDO0FBQU0sYUFBQTs7Ozs7OztJQThDeEIsSUFBTSxDQUFBLEVBQUMsS0FBSyxTQUFTLEtBQUMsa0JBQUEsR0FBQTs7OztJQWlFMUIsSUFBUSxDQUFBLEVBQUMsU0FBUyxLQUFDLGtCQUFBLEdBQUE7Ozs7Ozs7Ozs7Ozs7OztnQkFwRUssUUFDckI7Ozs7Ozs7Ozs7Ozs7OztBQWhEWixhQTRLSyxRQUFBLE1BQUEsTUFBQTtBQTNLRCxhQWlISyxNQUFBLElBQUE7QUFoSEQsYUErQ0ssTUFBQSxJQUFBO0FBOUNELGFBdUNNLE1BQUEsS0FBQTs7O0FBQ04sYUFFTSxNQUFBLEtBQUE7OztBQUNOLGFBRU0sTUFBQSxLQUFBOzs7Ozs7Ozs7Ozs7Ozs7O1lBN0NxQyxJQUFZLENBQUE7VUFBQTs7Ozs7WUF3Q04sSUFBUSxFQUFBO1VBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7TUFDcERBLEtBQVEsQ0FBQSxFQUFDLEtBQUssT0FBSTtBQUFBLGlCQUFBLElBQUEsUUFBQTs7O01BR2xCQSxLQUFRLENBQUEsRUFBQyxTQUFNO0FBQUEsaUJBQUEsSUFBQSxRQUFBOzs7UUFHbkJBLEtBQU0sQ0FBQSxFQUFDLEtBQUssU0FBUztRQUFDOzs7Ozs7Ozs7Ozs7OztRQWlFMUJBLEtBQVEsQ0FBQSxFQUFDLFNBQVM7UUFBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUE5RlIsYUFtQkEsUUFBQSxLQUFBLE1BQUE7QUFSSyxhQUFzQyxLQUFBLEtBQUE7QUFBQSxhQUtyQyxLQUFBLEtBQUE7QUFBQSxhQUVBLEtBQUEsS0FBQTtBQUFBLGFBQTRDLEtBQUEsS0FBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFsQ2xELGFBY0EsUUFBQSxLQUFBLE1BQUE7QUFISyxhQUF3QyxLQUFBLElBQUE7QUFBQSxhQUV2QyxLQUFBLElBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0lBa0NMLElBQVEsQ0FBQSxFQUFDLFFBQUksa0JBQUEsR0FBQTs7Ozs7Ozs7Ozs7Z0JBc0NDLEtBQUc7OztnQkFNSCxNQUFJOzs7Z0JBTUosV0FBUzs7Ozs7O09BZFUsSUFBTSxDQUFBLE1BQUssS0FDbkMsa0JBQ0EsTUFBRSxpQkFBQTs7T0FJc0IsSUFBTSxDQUFBLE1BQUssU0FDbkMsa0JBQ0EsTUFBRSxpQkFBQTs7T0FJc0IsSUFBTSxDQUFBLE1BQUssY0FDbkMsa0JBQ0EsTUFBRSxpQkFBQTs7Ozs7Ozs7O0FBbkRwQixhQWdDSyxRQUFBLE1BQUEsTUFBQTs7OztBQUNMLGFBcUJLLFFBQUEsTUFBQSxNQUFBO0FBcEJELGFBbUJLLE1BQUEsSUFBQTtBQWxCRCxhQUtBLE1BQUEsS0FBQTs7O0FBQ0EsYUFLQSxNQUFBLEtBQUE7OztBQUNBLGFBS0EsTUFBQSxLQUFBOzs7QUFHUixhQU1LLFFBQUEsTUFBQSxNQUFBO0FBTEQsYUFJQyxNQUFBLEtBQUE7Ozs7UUFGZSxJQUFLLENBQUE7TUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQXpEaEJBLEtBQVEsQ0FBQSxFQUFDO1FBQUk7Ozs7Ozs7Ozs7Ozs7O09Bb0NvQkEsS0FBTSxDQUFBLE1BQUssS0FDbkMsa0JBQ0EsTUFBRSxvQkFBQTs7Ozs7T0FJc0JBLEtBQU0sQ0FBQSxNQUFLLFNBQ25DLGtCQUNBLE1BQUUsb0JBQUE7Ozs7O09BSXNCQSxLQUFNLENBQUEsTUFBSyxjQUNuQyxrQkFDQSxNQUFFLG9CQUFBOzs7OztNQU9BQSxLQUFLLENBQUEsR0FBQTs7OztVQUFMQSxLQUFLLENBQUE7UUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7T0FwREUsU0FBUSxDQUFBLEVBQUMsU0FBVCxtQkFBZTs7Ozs7OztBQUpsQyxhQTRCSyxRQUFBLE1BQUEsTUFBQTtBQTNCRCxhQTBCSyxNQUFBLElBQUE7QUF6QkQsYUFJQyxNQUFBLEtBQUE7O0FBQ0QsYUFtQk0sTUFBQSxJQUFBOzs7Ozs7O1lBckJRLElBQWMsRUFBQTtVQUFBOzs7OztZQUlkLElBQVUsRUFBQTtVQUFBOzs7Ozs7Ozs7T0FMYixLQUFBQSxLQUFRLENBQUEsRUFBQyxTQUFULG1CQUFlLFNBQUksTUFBQSxVQUFBLG1CQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7SUE0RHZDLElBQVEsQ0FBQTtFQUFBOztpQ0FBYixRQUFJLEtBQUEsR0FBQTs7Ozs7Ozs7Ozs7Ozs7O0FBRFYsYUFzREssUUFBQSxLQUFBLE1BQUE7Ozs7Ozs7Ozs7Ozs7VUFyRE1BLEtBQVEsQ0FBQTtRQUFBOzttQ0FBYixRQUFJLEtBQUEsR0FBQTs7Ozs7Ozs7Ozs7Ozs0QkFBSixRQUFJLElBQUEsWUFBQSxRQUFBLEtBQUEsR0FBQTs7Ozs7Ozs7O3FDQUFKLFFBQUksS0FBQSxHQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUE2QlUsYUFZQSxRQUFBLEtBQUEsTUFBQTtBQURLLGFBQWlDLEtBQUEsTUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUF6QnRDLGFBWUEsUUFBQSxLQUFBLE1BQUE7QUFESyxhQUE0QixLQUFBLElBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQXVCcEMsSUFBWSxFQUFBOztNQUFDLElBQUksRUFBQTtJQUFBLElBQUE7Ozs7Ozs7Ozs7O01BbkNiQSxLQUFJLEVBQUEsRUFBQzs7QUFBTyxhQUFBOzs7Ozs7Ozs7UUE4QkwsSUFBQyxDQUFBOzs7O1FBQ0EsSUFBSSxFQUFBLEVBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztNQXZDMEQsSUFBUSxFQUFBOztRQUNwRixJQUFJLEVBQUE7TUFBQSxJQUFBLG9CQUFBOztPQUVvQixJQUFJLEVBQUEsRUFBQyxVQUMzQiwyQkFDQSxNQUFFLGlCQUFBOzs7QUFWWixhQWtESyxRQUFBLE1BQUEsTUFBQTtBQXRDRCxhQWtDSyxNQUFBLElBQUE7Ozs7O0FBQ0wsYUFFSyxNQUFBLElBQUE7Ozs7Ozs7Ozs7Y0E3Q1csSUFBWSxFQUFBOztnQkFBQyxJQUFJLEVBQUE7Y0FBQTtZQUFBO0FBQWpCLGtCQUFZLEVBQUE7O2dCQUFDLElBQUksRUFBQTtjQUFBLEVBQUEsTUFBQSxNQUFBLFNBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBd0NoQixJQUFJLEVBQUEsRUFBQzs7OztNQUlqQixJQUFZLEVBQUE7O1FBQUMsSUFBSSxFQUFBO01BQUEsSUFBQTtBQUFBLGlCQUFBLElBQUEsUUFBQTs7OztRQTNDMEQsSUFBUSxFQUFBOztVQUNwRixJQUFJLEVBQUE7UUFBQSxJQUFBLG9CQUFBOzs7O09BRW9CLElBQUksRUFBQSxFQUFDLFVBQzNCLDJCQUNBLE1BQUUsb0JBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQWpJM0IsSUFBUSxDQUFBLEVBQUMsUUFBSSxnQkFBQSxHQUFBOzs7Ozs7Ozs7Ozs7Ozs7OztRQUFiQSxLQUFRLENBQUEsRUFBQztRQUFJOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7UUFwR1AsTUFBWSxJQUFBOztRQUNaLFFBQW9CLElBQUE7O1FBQ3BCLE9BQWtELElBQUE7UUFDdkQsSUFBQyxDQUFJLFNBQWlCLE9BQWU7QUFDdkMsV0FBTyxTQUFTLEVBQUU7O01BR2xCLFNBQVM7TUFDVCxRQUFRO1FBa0JOLGFBQWMsVUFBYztBQUM5QixZQUFRLE9BQU8sSUFBSTs7UUFHakIsZUFBWSxNQUFBO0FBQ2QsWUFBUSxhQUFZOztRQUdsQixpQkFBa0IsT0FBUTtRQUN4QixTQUFTLEVBQUU7QUFDZixZQUFRLFlBQVksT0FBTyxLQUFLOztRQUc5QixhQUFVLE1BQUE7QUFDWixZQUFRLE1BQUs7O1FBR1gsV0FBWSxVQUFjO1NBQ3ZCLFVBQVUsa0JBQWdCO2FBQ3BCOztRQUVQLEtBQUssV0FBVyxLQUFLLEtBQUssVUFBVSxHQUFDO2NBQzVCLEtBQUssU0FBUyxLQUFLLFdBQVksS0FBSyxRQUFRLENBQUM7O1dBRW5EOztRQUdMLGVBQWdCLFVBQWM7VUFDMUIsUUFBUSxTQUFRLElBQUs7UUFDdkIsV0FBVyxHQUFDO1VBQ1IsYUFBYSxXQUFXO1VBQ3hCLE1BQU0sS0FBSyxJQUFJLFVBQVUsTUFBTTtVQUMvQixNQUFNLElBQUU7WUFDSixhQUFhLEdBQUM7NkJBQ0EsMEJBQW1COztnQ0FFbEIseUJBQWtCLEtBQUssSUFBSSxVQUFVOzs7WUFHcEQsYUFBYSxHQUFDO29CQUNKLFlBQUssT0FBTyxNQUFNLElBQUksU0FBSSxPQUFPLFVBQVU7O29CQUUzQyxZQUFLLE9BQU8sUUFBUSxJQUFJLFlBQUssT0FDbkMsS0FBSyxJQUFJLFVBQVUsQ0FBQTs7OzthQUt4QixTQUFTLG9CQUNGLFdBQ1IsU0FBUyxJQUFBLEdBQ0osWUFBSyxPQUFPLE1BQU0sTUFBQTs7O1FBSy9CLFdBQVksT0FBYTtBQUMzQixZQUFRLFNBQVMsQ0FBQzs7UUFHaEIsZUFBZ0IsVUFBb0IsT0FBYTtVQUM3QyxPQUFJLElBQU8sc0JBQUk7QUFDckIsU0FBSyxRQUFTLFVBQUk7QUFDZCxXQUFLLFNBQVMsTUFBTSxFQUFFLFFBQU8sTUFBQTtBQUN6QixnQkFBUSxTQUFTLEdBQUcsSUFBSTs7O0FBR2hDLFNBQUssaUJBQWlCLENBQUM7OzhDQStGa0IsU0FBUyxFQUFFO2dEQU1YLFNBQVMsTUFBTTtnREFNZixTQUFTLFdBQVc7O0FBVTdCLFlBQUssS0FBQTs7OztBQVdiLGVBQVcsSUFBSTs7Ozs7Ozs7Ozs7OztBQW5OM0M7QUFBQyxxQkFBQSxHQUFFLFdBQVcsU0FDUixPQUFPLEtBQUssT0FBUSxVQUFJO2NBQ2hCLGNBQWM7Y0FDZCxZQUFZO2NBQ1osT0FBSztBQUNMLHdCQUFZLEtBQUssS0FBSyxZQUFXLEVBQUcsU0FBUyxNQUFNLFlBQVcsQ0FBQTs7Y0FFOUQsUUFBTTtnQkFDRixXQUFXO0FBQVEsNEJBQVcsQ0FBSSxLQUFLO2dCQUN2QyxXQUFXO0FBQWEsNEJBQWMsS0FBSzs7aUJBRzVDLGVBQWU7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7TUNLTCxJQUFTLENBQUEsRUFBQzs7Ozs7Ozs7TUFXVixJQUFTLENBQUEsRUFBQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFqQnJDLGFBc0RLLFFBQUEsT0FBQSxNQUFBO0FBckRELGFBb0RLLE9BQUEsS0FBQTtBQW5ERCxhQVVLLE9BQUEsSUFBQTtBQVRELGFBQThDLE1BQUEsSUFBQTs7QUFDOUMsYUFPSyxNQUFBLElBQUE7QUFORCxhQUtDLE1BQUEsTUFBQTs7QUFHVCxhQVVLLE9BQUEsSUFBQTtBQVRELGFBQStDLE1BQUEsSUFBQTs7QUFDL0MsYUFPSyxNQUFBLElBQUE7QUFORCxhQUtDLE1BQUEsTUFBQTs7QUFHVCxhQUtLLE9BQUEsSUFBQTtBQUpELGFBQW9ELE1BQUEsSUFBQTs7QUFDcEQsYUFFSyxNQUFBLElBQUE7QUFERCxhQUEyRCxNQUFBLE1BQUE7O01BQXRCLElBQVMsQ0FBQSxFQUFDOztBQUd2RCxhQUtLLE9BQUEsS0FBQTtBQUpELGFBQTZELE9BQUEsSUFBQTs7QUFDN0QsYUFFSyxPQUFBLEtBQUE7QUFERCxhQUFtRSxPQUFBLE1BQUE7O01BQTlCLElBQVMsQ0FBQSxFQUFDOztBQUd2RCxhQVFLLE9BQUEsS0FBQTtBQVBELGFBQTRELE9BQUEsS0FBQTs7QUFDNUQsYUFLSyxPQUFBLEtBQUE7QUFKRCxhQUdDLE9BQUEsTUFBQTs7TUFEaUIsSUFBUyxDQUFBLEVBQUM7O0FBSXBDLGFBT0ssT0FBQSxLQUFBO0FBTkQsYUFFSyxPQUFBLEtBQUE7O0FBQ0wsYUFFSyxPQUFBLEtBQUE7QUFERCxhQUE0RCxPQUFBLE1BQUE7O01BQXZCLElBQVMsQ0FBQSxFQUFDOzs7Ozs7O1lBM0NoQyxJQUFhLENBQUE7VUFBQTs7Ozs7WUFXYixJQUFjLENBQUE7VUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7TUFabEJDLEtBQVMsQ0FBQSxFQUFDLFlBQU8sT0FBQSxVQUFBLG9CQUFBOzs7OztNQVdqQkEsS0FBUyxDQUFBLEVBQUMsYUFBUSxPQUFBLFVBQUEsb0JBQUE7Ozs7OztRQVVRQSxLQUFTLENBQUEsRUFBQzs7Ozs7UUFNVkEsS0FBUyxDQUFBLEVBQUM7Ozs7O1FBUTdCQSxLQUFTLENBQUEsRUFBQzs7Ozs7UUFTU0EsS0FBUyxDQUFBLEVBQUM7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBM0V6RCxnQkFBaUIsT0FBUTtVQUNyQixTQUFTLEVBQUU7VUFDWCxRQUFRLFNBQVMsT0FBTyxLQUFLO0FBQ25DLGFBQVMsT0FBUSxDQUFBQyxPQUFDO1VBQ1YsU0FBUyxHQUFDO0FBQ1YsUUFBQUEsR0FBRSxVQUFVOztBQUVoQixhQUFPLFFBQVFBLEdBQUUsUUFBUSxTQUFRO2FBQzFCQTs7O1FBSVQsaUJBQWtCLE9BQVE7VUFDdEIsU0FBUyxFQUFFO1VBQ1gsUUFBUSxTQUFTLE9BQU8sS0FBSztBQUNuQyxhQUFTLE9BQVEsQ0FBQUEsT0FBQztVQUNWLFNBQVMsR0FBQztBQUNWLFFBQUFBLEdBQUUsV0FBVzs7QUFFakIsYUFBTyxRQUFRQSxHQUFFLFFBQVEsU0FBUTthQUMxQkE7Ozs7QUFnQ3NDLGNBQVUsWUFBUyxLQUFBOzs7O0FBTW5CLGNBQVUsb0JBQWlCLEtBQUE7Ozs7QUFROUMsY0FBVSxvQkFBaUIsS0FBQTs7OztBQVNSLGNBQVUsYUFBVSxLQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNaakMsYUFBNEIsUUFBQSxNQUFBLE1BQUE7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUk1QyxhQUE4QixRQUFBLE1BQUEsTUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRjlCLGFBQTZCLFFBQUEsTUFBQSxNQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQWtGckMsYUFtQk0sUUFBQSxNQUFBLE1BQUE7Ozs7OztVQW5CVSxJQUFLLENBQUE7UUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQWhCckIsYUFjTSxRQUFBLE1BQUEsTUFBQTs7Ozs7O1VBZFUsSUFBSyxDQUFBO1FBQUE7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQTFEWixJQUFNLENBQUEsRUFBQyxTQUFTLFFBQUs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQVZyQixJQUFNLENBQUEsRUFBQyxXQUFPQyxtQkFBQSxHQUFBOzs7OztNQUNkQyxLQUFNLENBQUEsRUFBQyxTQUFTOztBQUFNLGFBQUFDOzs7Ozs7O0lBa0U3QkQsS0FBTSxDQUFBLEVBQUM7QUFBTyxhQUFBRTs7Ozs7Ozs7OztNQTBHbkJGLEtBQUssQ0FBQSxLQUFJOztBQUFPLGFBQUE7OztNQUVYQSxLQUFLLENBQUEsS0FBSTs7QUFBVSxhQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztRQTNJYyxJQUFZLENBQUE7TUFBQTs7Ozs7Ozs7Ozs7Ozs7OztBQTVDL0QsYUEyTEssUUFBQSxNQUFBLE1BQUE7QUExTEQsYUFpTEssTUFBQSxJQUFBO0FBaExELGFBOENLLE1BQUEsSUFBQTtBQTdDRCxhQWtCSyxNQUFBLElBQUE7QUFqQkQsYUFXSyxNQUFBLElBQUE7Ozs7OztBQURELGFBQVksTUFBQSxLQUFBOztBQUVoQixhQUlLLE1BQUEsSUFBQTtBQUhELGFBRU0sTUFBQSxLQUFBOzs7QUFHZCxhQXlCSyxNQUFBLElBQUE7QUFuQkQsYUFrQkcsTUFBQSxDQUFBO0FBakJDLGFBT0MsR0FBQSxPQUFBO0FBQ0QsYUFRQyxHQUFBLE9BQUE7O0FBSWIsYUFnSUssTUFBQSxJQUFBO0FBL0hELGFBdUJNLE1BQUEsS0FBQTs7OztBQXdDTixhQWdCTSxNQUFBLEtBQUE7O0FBQ04sYUFzQk0sTUFBQSxLQUFBOztBQUNOLGFBdUJNLE1BQUEsS0FBQTs7QUFJZCxhQU1LLE1BQUEsSUFBQTs7Ozs7Ozs7Ozs7WUFwTHFCLElBQVUsRUFBQTtVQUFBOzs7OztZQVVULElBQVcsRUFBQTtVQUFBOzs7Ozs7Ozs7OztZQWlHZCxJQUFLLENBQUE7VUFBQTs7Ozs7WUFpQkwsSUFBSSxFQUFBO1VBQUE7Ozs7Ozs7Ozs7Ozs7O1FBMUhQQSxLQUFNLENBQUEsRUFBQztRQUFPOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7TUFVZEEsS0FBTSxDQUFBLEVBQUMsU0FBUyxRQUFLO0FBQUEsaUJBQUEsSUFBQSxRQUFBOzs7Ozs7O1VBMEJLQSxLQUFZLENBQUE7UUFBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztJQXpGekQsU0FBUzs7Ozs7UUFOSixNQUFZLElBQUE7O1FBQ1osTUFBWSxJQUFBO1FBQ1osUUFBb0IsSUFBQTtRQUNwQixPQUFrRCxJQUFBO01BRXpELFFBQXdDO1FBTXRDLFFBQUssTUFBQTtTQUNGLE9BQU8sU0FBTztBQUNmLFlBQU0sTUFBSzs7O1FBSWIsUUFBSyxNQUFBO0FBQ1AsVUFBTSxNQUFLOztRQUdULFFBQUssTUFBQTtRQUNILE9BQU8sU0FBTztBQUNkLFlBQU0sTUFBSzs7O1FBSWIsT0FBSSxNQUFBO0FBQ04sVUFBTSxNQUFLO0FBQ1gsVUFBTSxXQUFVOztRQUdkLGNBQVcsTUFBQTtBQUNiLFVBQU0sWUFBVzs7UUFHZixhQUFVLE1BQUE7QUFDWixVQUFNLFdBQVU7O1FBR2QsY0FBZSxXQUEyQjtRQUN4QyxVQUFVLE9BQUs7c0JBQ2YsUUFBUSxPQUFPOzs7b0JBR25CLFFBQVEsS0FBSzs7O0FBMERHLGdCQUFZLE9BQU87OztBQXVHbkIsZ0JBQVksVUFBVTs7Ozs7Ozs7Ozs7Ozs7O0FBdE0xQztBQUFDLHFCQUFBLEdBQUUsZUFBZSxPQUFPLFNBQVMsU0FBUyxPQUFPLFFBQVEsTUFBTTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QXpCWmhFLElBQUFHLG1CQUFpQztBQUUxQixJQUFNLGtCQUFrQjtBQUV4QixJQUFNLFlBQU4sY0FBd0IsMEJBQVM7QUFBQSxFQUlwQyxZQUFZLFFBQTZCLE1BQXFCO0FBQzFELFVBQU0sSUFBSTtBQUNWLFNBQUssU0FBUztBQUNkLFNBQUssT0FBTztBQUFBLEVBQ2hCO0FBQUEsRUFFQSxjQUFzQjtBQUNsQixXQUFPO0FBQUEsRUFDWDtBQUFBLEVBRUEsaUJBQXlCO0FBQ3JCLFdBQU87QUFBQSxFQUNYO0FBQUEsRUFFQSxNQUFNLFNBQVM7QUFDWCxTQUFLLFlBQVksSUFBSSwyQkFBZTtBQUFBLE1BQ2hDLFFBQVEsS0FBSztBQUFBLE1BQ2IsT0FBTztBQUFBLFFBQ0gsT0FBTyxLQUFLLE9BQU87QUFBQSxRQUNuQixPQUFPLEtBQUssT0FBTztBQUFBLFFBQ25CLFNBQVMsS0FBSyxPQUFPO0FBQUEsUUFDckIsUUFBUSxDQUFDLFNBQWlCLE9BQW9CO0FBQzFDLDRDQUFpQjtBQUFBLFlBQ2IsS0FBSyxPQUFPO0FBQUEsWUFDWjtBQUFBLFlBQ0E7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFVBQ0o7QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0w7QUFBQSxFQUVBLE1BQU0sVUFBVTtBQTdDcEI7QUE4Q1EsZUFBSyxjQUFMLG1CQUFnQjtBQUFBLEVBQ3BCO0FBQ0o7OztBRC9DQSxJQUFBQyxvQkFBOEM7Ozt1QjJCQ2I7OztBQ0RGLFNBQVIsZUFBZ0M7QUFDbkMsTUFBSSxPQUFPLElBQUksS0FBSyxDQUFDLHdWQUEwVixHQUFHLEVBQUMsTUFBTSxrQkFBaUIsQ0FBQztBQUMzWSxNQUFJLE1BQU0sSUFBSSxnQkFBZ0IsSUFBSTtBQUNsQyxNQUFJLFNBQVMsSUFBSSxPQUFPLEdBQUc7QUFDM0IsTUFBSSxnQkFBZ0IsR0FBRztBQUN2QixTQUFPO0FBQ1g7OztBQ0ZoQixJQUFBQyxtQkFBOEI7OztBQ0Y5QixJQUFBQyxtQkFBc0M7QUFzQ3RDLElBQXFCLFNBQXJCLE1BQTRCO0FBQUEsRUFHeEIsWUFBWSxRQUE2QjtBQUNyQyxTQUFLLFNBQVM7QUFBQSxFQUNsQjtBQUFBLEVBRUEsTUFBYSxJQUFJLEtBQXdDO0FBQ3JELFVBQU0sVUFBVSxNQUFNLEtBQUssZUFBZSxHQUFHO0FBQzdDLFVBQU0sTUFBTSxLQUFLLFVBQVUsR0FBRztBQUM5QixRQUFJLFNBQVM7QUFDVCxZQUFNLFVBQVUsTUFBTSxLQUFLLE9BQU8sS0FBSyxPQUFPO0FBQzlDLFVBQUksU0FBUztBQUNULGNBQU0sS0FBSyxPQUFPLElBQUksTUFBTSxPQUFPLFNBQVM7QUFBQSxFQUFLLFNBQVM7QUFBQSxNQUM5RDtBQUFBLElBQ0o7QUFFQSxXQUFPO0FBQUEsRUFDWDtBQUFBLEVBRUEsTUFBYSxlQUFlLEtBQXdDO0FBQ2hFLFVBQU1DLFlBQVcsS0FBSyxPQUFRLFlBQVk7QUFHMUMsUUFBSUEsVUFBUyxhQUFhLFNBQVNBLFVBQVMsYUFBYSxJQUFJLE1BQU07QUFDL0Q7QUFBQSxJQUNKO0FBR0EsUUFDSUEsVUFBUyxjQUNULElBQUksS0FBSyxRQUNULElBQUksS0FBSyxLQUFLLFNBQVMsSUFBSSxHQUM3QjtBQUNFLFlBQU0sT0FBTyxLQUFLLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDL0IsSUFBSSxLQUFLO0FBQUEsTUFDYjtBQUNBLFVBQUksUUFBUSxnQkFBZ0Isd0JBQU87QUFDL0IsZUFBTztBQUFBLE1BQ1g7QUFBQSxJQUVKO0FBRUEsUUFBSUEsVUFBUyxZQUFZLFFBQVE7QUFDN0I7QUFBQSxJQUNKO0FBR0EsUUFBSUEsVUFBUyxZQUFZLFNBQVM7QUFDOUIsYUFBTyxNQUFZLGlCQUFpQjtBQUFBLElBQ3hDO0FBR0EsUUFBSUEsVUFBUyxXQUFXLFVBQVU7QUFDOUIsYUFBTyxNQUFZLGtCQUFrQjtBQUFBLElBQ3pDO0FBR0EsUUFBSUEsVUFBUyxZQUFZLFFBQVE7QUFDN0IsVUFBSUEsVUFBUyxTQUFTO0FBQ2xCLFlBQUksT0FBT0EsVUFBUztBQUNwQixZQUFJLENBQUMsS0FBSyxTQUFTLElBQUksR0FBRztBQUN0QixrQkFBUTtBQUFBLFFBQ1o7QUFDQSxZQUFJO0FBQ0EsaUJBQU8sTUFBWSxpQkFBaUIsS0FBSyxPQUFPLEtBQUssSUFBSTtBQUFBLFFBQzdELFNBQVMsT0FBUDtBQUNFLGNBQUksaUJBQWlCLE9BQU87QUFDeEIsZ0JBQUksd0JBQU8sTUFBTSxPQUFPO0FBQUEsVUFDNUI7QUFDQTtBQUFBLFFBQ0o7QUFBQSxNQUNKO0FBQUEsSUFDSjtBQUFBLEVBQ0o7QUFBQSxFQUVRLFVBQVUsS0FBMkI7QUFDekMsV0FBTztBQUFBLE1BQ0gsTUFBTSxJQUFJO0FBQUEsTUFDVixVQUFVLEtBQUssTUFBTSxJQUFJLFVBQVUsR0FBSztBQUFBLE1BQ3hDLE9BQU8sSUFBSTtBQUFBLE1BQ1gsS0FBSyxJQUFJLEtBQUssRUFBRSxRQUFRO0FBQUEsTUFDeEIsU0FBUyxJQUFJO0FBQUEsTUFDYixNQUFNLElBQUk7QUFBQSxNQUNWLFVBQVUsSUFBSSxTQUFTLElBQUk7QUFBQSxJQUMvQjtBQUFBLEVBQ0o7QUFBQSxFQUVBLE1BQWMsT0FBTyxLQUFlLE1BQThCO0FBQzlELFVBQU1BLFlBQVcsS0FBSyxPQUFPLFlBQVk7QUFDekMsUUFDSUEsVUFBUyxjQUFjLFlBQ2pCLGFBQWEsS0FBSyxPQUFPLEdBQUcsR0FDcEM7QUFFRSxVQUFJO0FBQ0EsZUFBTyxNQUFZO0FBQUEsVUFDZixLQUFLLE9BQU87QUFBQSxVQUNaO0FBQUEsVUFDQUEsVUFBUztBQUFBLFVBQ1Q7QUFBQSxRQUNKO0FBQUEsTUFDSixTQUFTLEdBQVA7QUFDRSxZQUFJLHdCQUFPLGtCQUFrQjtBQUM3QixnQkFBUSxNQUFNLG9CQUFvQixDQUFDO0FBQ25DLGVBQU87QUFBQSxNQUNYO0FBQUEsSUFDSixPQUFPO0FBRUgsVUFBSSxDQUFDLElBQUksVUFBVTtBQUNmLGVBQU87QUFBQSxNQUNYO0FBRUEsVUFBSSxZQUFRLHlCQUFPLElBQUksS0FBSztBQUM1QixVQUFJLFVBQU0seUJBQU8sSUFBSSxHQUFHO0FBQ3hCLFVBQUlBLFVBQVMsY0FBYyxVQUFVO0FBQ2pDLGVBQU8sS0FBSyxJQUFJLFFBQVEsSUFBSSxpQkFBaUIsTUFBTTtBQUFBLFVBQy9DO0FBQUEsUUFDSixPQUFPLElBQUksT0FBTyxPQUFPO0FBQUEsTUFDN0I7QUFFQSxVQUFJQSxVQUFTLGNBQWMsV0FBVztBQUNsQyxjQUFNLFFBQVEsSUFBSSxRQUFRLFNBQVMsY0FBTztBQUMxQyxlQUFPLEtBQUssb0JBQW9CLElBQUkscUJBQ2hDLElBQUksdUJBQ08sTUFBTTtBQUFBLFVBQ2pCO0FBQUEsUUFDSixlQUFlLElBQUksT0FBTyxrQkFBa0I7QUFBQSxNQUNoRDtBQUVBLGFBQU87QUFBQSxJQUNYO0FBQUEsRUFDSjtBQUNKOzs7QUN6S0EsSUFBTyx1QkFBUTs7O0FGYWYsSUFBTSxlQUF5QjtBQUFBLEVBQzNCLFFBQVE7QUFBQSxFQUNSLFVBQVU7QUFBQSxFQUNWLE1BQU07QUFBQSxFQUNOLFVBQVU7QUFBQSxFQUNWLE1BQU07QUFBQSxFQUNOLE1BQU07QUFBQSxFQUNOLFFBQVE7QUFBQSxFQUNSLFdBQVc7QUFBQSxFQUNYLFNBQVM7QUFBQSxFQUNULE1BQU07QUFBQSxFQUNOLEtBQUs7QUFBQSxFQUNMLFNBQVM7QUFBQSxFQUNULFdBQVc7QUFBQSxFQUNYLFdBQVc7QUFBQSxFQUNYLE9BQU87QUFBQSxFQUNQLGFBQWE7QUFBQSxFQUNiLFVBQVU7QUFBQSxFQUNWLFlBQVk7QUFBQSxFQUNaLE1BQU0sQ0FBQztBQUFBLEVBQ1AsTUFBTTtBQUNWO0FBc0JBLElBQXFCLFNBQXJCLE1BQTJEO0FBQUEsRUFtQnZELFlBQVksUUFBNkI7QUFKekMsU0FBUSxnQkFBZ0MsQ0FBQztBQUtyQyxTQUFLLFNBQVM7QUFDZCxTQUFLLFNBQVMsSUFBSSxPQUFPLE1BQU07QUFDL0IsUUFBSSxRQUFRLEtBQUssU0FBUyxPQUFPLFlBQVksRUFBRSxPQUFPO0FBQ3RELFNBQUssUUFBUTtBQUFBLE1BQ1QsV0FBVyxPQUFPLFlBQVksRUFBRTtBQUFBLE1BQ2hDLG1CQUFtQixPQUFPLFlBQVksRUFBRTtBQUFBLE1BQ3hDLFNBQVMsT0FBTyxZQUFZLEVBQUU7QUFBQSxNQUM5QixVQUFVLE9BQU8sWUFBWSxFQUFFO0FBQUEsTUFDL0IsU0FBUztBQUFBO0FBQUEsTUFFVCxNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxVQUFVLE9BQU8sWUFBWSxFQUFFO0FBQUEsTUFDL0I7QUFBQSxJQUNKO0FBRUEsUUFBSSxRQUFRLFNBQVMsS0FBSyxLQUFLO0FBRS9CLFNBQUssU0FBUyxNQUFNO0FBRXBCLFNBQUssUUFBUSxRQUFRLE9BQU8sQ0FBQyxZQUFZO0FBQUEsTUFDckMsR0FBRztBQUFBLE1BQ0gsVUFBVSxLQUFLLE9BQU8sT0FBTyxPQUFPLE9BQU8sT0FBTztBQUFBLE1BQ2xELFVBQVUsT0FBTyxTQUFTLE9BQU87QUFBQSxJQUNyQyxFQUFFO0FBRUYsU0FBSyxZQUFZLEtBQUssTUFBTTtBQUM1QixTQUFLLGNBQWM7QUFBQSxNQUNmLEtBQUssTUFBTSxVQUFVLENBQUMsVUFBVTtBQUM1QixhQUFLLFFBQVE7QUFBQSxNQUNqQixDQUFDO0FBQUEsSUFDTDtBQUNBLFNBQUssUUFBUSxhQUFPO0FBQ3BCLFNBQUssTUFBTSxZQUFZLENBQUMsRUFBRSxLQUFLLE1BQVc7QUFDdEMsV0FBSyxLQUFLLElBQWM7QUFBQSxJQUM1QjtBQUFBLEVBQ0o7QUFBQSxFQUVRLE9BQU8sT0FBZSxTQUFnQztBQUMxRCxRQUFJLFdBQVcsS0FBSyxJQUFJLFFBQVEsT0FBTztBQUN2QyxRQUFJLE1BQU0sS0FBSyxNQUFNLFdBQVcsR0FBSztBQUNyQyxRQUFJLE1BQU0sS0FBSyxNQUFPLFdBQVcsTUFBUyxHQUFJO0FBQzlDLFFBQUksU0FBUyxNQUFNLEtBQUssSUFBSSxRQUFRLElBQUksU0FBUztBQUNqRCxRQUFJLFNBQVMsTUFBTSxLQUFLLElBQUksUUFBUSxJQUFJLFNBQVM7QUFDakQsUUFBSSxPQUFPLFVBQVUsUUFBUSxNQUFNO0FBQ25DLFdBQU87QUFBQSxNQUNILFFBQVE7QUFBQSxNQUNSLE9BQU8sR0FBRyxPQUFPLFlBQVk7QUFBQSxJQUNqQztBQUFBLEVBQ0o7QUFBQSxFQUVRLFNBQVMsU0FBaUI7QUFDOUIsV0FBTyxVQUFVLEtBQUs7QUFBQSxFQUMxQjtBQUFBLEVBRVEsS0FBSyxHQUFXO0FBRXBCLFFBQUksU0FBa0I7QUFDdEIsUUFBSSxRQUFpQjtBQUNyQixTQUFLLE9BQU8sQ0FBQ0MsT0FBTTtBQUNmLFVBQUlBLEdBQUUsU0FBUztBQUNYLGNBQU0sWUFBWUEsR0FBRSxXQUFXQSxHQUFFO0FBQ2pDLFFBQUFBLEdBQUUsV0FBVztBQUNiLFlBQUlBLEdBQUUsV0FBV0EsR0FBRSxTQUFTLENBQUNBLEdBQUUsbUJBQW1CO0FBRzlDLFVBQUFBLEdBQUUsVUFBVUEsR0FBRTtBQUFBLFFBQ2xCO0FBQ0EsaUJBQVMsQ0FBQyxhQUFhQSxHQUFFLFdBQVdBLEdBQUU7QUFBQSxNQUMxQyxPQUFPO0FBQ0gsZ0JBQVE7QUFBQSxNQUNaO0FBQ0EsYUFBT0E7QUFBQSxJQUNYLENBQUM7QUFDRCxRQUFJLENBQUMsU0FBUyxRQUFRO0FBQ2xCLFdBQUssT0FBTztBQUFBLElBQ2hCO0FBQUEsRUFDSjtBQUFBLEVBRVEsU0FBUztBQUNiLFFBQUksWUFBWTtBQUNoQixTQUFLLE9BQU8sQ0FBQyxVQUFVO0FBQ25CLFdBQUssT0FBTyxLQUFLO0FBQ2pCLFVBQUksQ0FBQyxFQUFFLG1CQUFtQjtBQUN4QixjQUFNLE1BQU0sS0FBSyxpQkFBaUIsS0FBSztBQUN2QyxhQUFLLFdBQVcsR0FBRztBQUNuQixvQkFBWSxNQUFNO0FBQ2xCLGVBQU8sS0FBSyxXQUFXLEtBQUs7QUFBQSxNQUM5QixPQUFPO0FBR0wsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNKLENBQUM7QUFDRCxRQUFJLFdBQVc7QUFDWCxXQUFLLE1BQU07QUFBQSxJQUNmO0FBQUEsRUFDSjtBQUFBLEVBRVEsaUJBQWlCQSxJQUEyQjtBQXRMeEQ7QUF1TFEsUUFBSSxRQUFRLEVBQUUsR0FBR0EsR0FBRTtBQUNuQixRQUFJLFNBQU8sVUFBSyxPQUFPLFlBQVosbUJBQXFCLFFBQzFCLEVBQUUsR0FBRyxLQUFLLE9BQU8sUUFBUSxLQUFLLElBQzlCLEVBQUUsR0FBRyxhQUFhO0FBRXhCLFFBQUksQ0FBQyxLQUFLLE1BQU07QUFDWixXQUFLLFFBQU8sc0JBQUssT0FBTyxZQUFaLG1CQUFxQixTQUFyQixtQkFBMkIsU0FBM0IsWUFBbUM7QUFDL0MsV0FBSyxZQUFXLHNCQUFLLE9BQU8sWUFBWixtQkFBcUIsU0FBckIsbUJBQTJCLFNBQTNCLFlBQW1DO0FBQUEsSUFDdkQ7QUFFQSxXQUFPLEVBQUUsR0FBRyxPQUFPLEtBQUs7QUFBQSxFQUM1QjtBQUFBLEVBRUEsTUFBYyxXQUFXLEtBQWlCO0FBcE05QztBQXFNUSxRQUFJLElBQUksUUFBUSxRQUFRO0FBQ3BCLGNBQU0sVUFBSyxPQUFPLFlBQVosbUJBQXFCO0FBQUEsSUFDL0I7QUFDQSxVQUFNLEtBQUssT0FBTyxJQUFJLEdBQUc7QUFBQSxFQUM3QjtBQUFBLEVBRU8sUUFBUTtBQUNYLFNBQUssT0FBTyxDQUFDQSxPQUFNO0FBQ2YsVUFBSUMsT0FBTSxJQUFJLEtBQUssRUFBRSxRQUFRO0FBQzdCLFVBQUksQ0FBQ0QsR0FBRSxXQUFXO0FBRWQsUUFBQUEsR0FBRSxVQUFVO0FBQ1osUUFBQUEsR0FBRSxXQUFXQSxHQUFFLFNBQVMsU0FBU0EsR0FBRSxVQUFVQSxHQUFFO0FBQy9DLFFBQUFBLEdBQUUsUUFBUUEsR0FBRSxXQUFXLEtBQUs7QUFDNUIsUUFBQUEsR0FBRSxZQUFZQztBQUFBLE1BQ2xCO0FBQ0EsTUFBQUQsR0FBRSxZQUFZO0FBQ2QsTUFBQUEsR0FBRSxVQUFVO0FBQ1osV0FBSyxNQUFNLFlBQVk7QUFBQSxRQUNuQixPQUFPO0FBQUEsUUFDUCxRQUFRLEtBQUssT0FBTyxZQUFZLEVBQUU7QUFBQSxNQUN0QyxDQUFDO0FBQ0QsYUFBT0E7QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNMO0FBQUEsRUFFUSxXQUFXLE9BQW1CO0FBRWxDLFFBQUksTUFBTSxZQUFZLEdBQUc7QUFDckIsWUFBTSxPQUFPO0FBQUEsSUFDakIsT0FBTztBQUNILFlBQU0sT0FBTyxNQUFNLFFBQVEsU0FBUyxVQUFVO0FBQUEsSUFDbEQ7QUFDQSxVQUFNLFdBQVcsTUFBTSxRQUFRLFNBQVMsTUFBTSxVQUFVLE1BQU07QUFDOUQsVUFBTSxRQUFRLE1BQU0sV0FBVyxLQUFLO0FBQ3BDLFVBQU0sWUFBWTtBQUNsQixVQUFNLFVBQVU7QUFDaEIsU0FBSyxNQUFNLFlBQVk7QUFBQSxNQUNuQixPQUFPO0FBQUEsTUFDUCxRQUFRLEtBQUssT0FBTyxZQUFZLEVBQUU7QUFBQSxJQUN0QyxDQUFDO0FBQ0QsVUFBTSxZQUFZO0FBQ2xCLFVBQU0sVUFBVTtBQUNoQixXQUFPO0FBQUEsRUFDWDtBQUFBLEVBRUEsTUFBYyxPQUFPLE9BQW1CO0FBQ3BDLFVBQU0sTUFBTSxLQUFLLGlCQUFpQixLQUFLO0FBQ3ZDLFVBQU0sVUFBVSxNQUFNLEtBQUssT0FBTyxlQUFlLEdBQUc7QUFDcEQsVUFBTSxRQUFRLE1BQU0sUUFBUSxTQUFTLGNBQU87QUFDNUMsVUFBTUUsUUFBTyxHQUFHLHVCQUNaLE1BQU0sU0FBUyxTQUFTLFlBQVksa0JBQ2hDLE1BQU07QUFFZCxRQUFJLEtBQUssT0FBTyxZQUFZLEVBQUUsdUJBQXVCO0FBQ2pELFlBQU0sZUFBZ0IsUUFBUSxVQUFVLEVBQVUsT0FDN0M7QUFDTCxZQUFNLGtCQUFrQixJQUFJLGFBQWE7QUFBQSxRQUNyQyxPQUFPO0FBQUEsUUFDUCxNQUFNQTtBQUFBLFFBQ04sUUFBUTtBQUFBLE1BQ1osQ0FBQztBQUNELHNCQUFnQixHQUFHLFNBQVMsTUFBTTtBQUM5QixZQUFJLFNBQVM7QUFDVCxlQUFLLE9BQU8sSUFBSSxVQUFVLFFBQVEsT0FBTyxFQUFFLFNBQVMsT0FBTztBQUFBLFFBQy9EO0FBQ0Esd0JBQWdCLE1BQU07QUFBQSxNQUMxQixDQUFDO0FBQ0Qsc0JBQWdCLEtBQUs7QUFBQSxJQUN6QixPQUFPO0FBQ0gsVUFBSSxXQUFXLElBQUksaUJBQWlCO0FBQ3BDLFVBQUksT0FBTyxTQUFTLFNBQVMsTUFBTTtBQUNuQyxXQUFLLFFBQVEsR0FBR0EsT0FBTTtBQUN0QixlQUFTLGlCQUFpQixTQUFTLE1BQU07QUFDckMsWUFBSSxTQUFTO0FBQ1QsZUFBSyxPQUFPLElBQUksVUFBVSxRQUFRLE9BQU8sRUFBRSxTQUFTLE9BQU87QUFBQSxRQUMvRDtBQUFBLE1BQ0osQ0FBQztBQUNELFVBQUksd0JBQU8sUUFBUTtBQUFBLElBQ3ZCO0FBRUEsUUFBSSxLQUFLLE9BQU8sWUFBWSxFQUFFLG1CQUFtQjtBQUM3QyxXQUFLLFVBQVU7QUFBQSxJQUNuQjtBQUFBLEVBQ0o7QUFBQSxFQUVPLFFBQVE7QUFDWCxTQUFLLE9BQU8sQ0FBQyxVQUFVO0FBQ25CLFlBQU0sVUFBVTtBQUNoQixXQUFLLE1BQU0sWUFBWTtBQUFBLFFBQ25CLE9BQU87QUFBQSxRQUNQLFFBQVEsS0FBSyxPQUFPLFlBQVksRUFBRTtBQUFBLE1BQ3RDLENBQUM7QUFDRCxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRU8sUUFBUTtBQUNYLFNBQUssT0FBTyxDQUFDLFVBQVU7QUFDbkIsVUFBSSxNQUFNLFVBQVUsR0FBRztBQUNuQixhQUFLLE9BQU8sSUFBSSxLQUFLLGlCQUFpQixLQUFLLENBQUM7QUFBQSxNQUNoRDtBQUVBLFlBQU0sV0FDRixNQUFNLFFBQVEsU0FBUyxNQUFNLFVBQVUsTUFBTTtBQUNqRCxZQUFNLFFBQVEsTUFBTSxXQUFXLEtBQUs7QUFDcEMsWUFBTSxZQUFZO0FBQ2xCLFlBQU0sVUFBVTtBQUVoQixVQUFJLENBQUMsS0FBSyxPQUFPLFFBQVMsUUFBUTtBQUM5QixhQUFLLE9BQU8sUUFBUyxNQUFNO0FBQUEsTUFDL0I7QUFDQSxXQUFLLE1BQU0sWUFBWTtBQUFBLFFBQ25CLE9BQU87QUFBQSxRQUNQLFFBQVEsS0FBSyxPQUFPLFlBQVksRUFBRTtBQUFBLE1BQ3RDLENBQUM7QUFDRCxZQUFNLFlBQVk7QUFDbEIsWUFBTSxVQUFVO0FBQ2hCLGFBQU87QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNMO0FBQUEsRUFFTyxXQUFXLFVBQXdDO0FBQ3RELFNBQUssT0FBTyxDQUFDRixPQUFNO0FBQ2YsVUFBSSxVQUFVLEtBQUssV0FBV0EsRUFBQztBQUMvQixVQUFJLFVBQVU7QUFDVixpQkFBUyxPQUFPO0FBQUEsTUFDcEI7QUFDQSxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRU8sY0FBYztBQUNqQixTQUFLLE1BQU0sVUFBVSxLQUFLLE1BQU0sSUFBSSxLQUFLLE1BQU07QUFBQSxFQUNuRDtBQUFBLEVBRU8sWUFBWTtBQUNmLFFBQUksUUFBUSxPQUFNO0FBQ2xCLFFBQUksY0FBYyxLQUFLLE9BQU8sWUFBWSxFQUFFO0FBQzVDLFFBQUksYUFBYTtBQUNiLFlBQU0sWUFDRixLQUFLLE9BQU8sSUFBSSxNQUFNLHNCQUFzQixXQUFXO0FBQzNELFVBQUksYUFBYSxxQkFBcUIsd0JBQU87QUFDekMsY0FBTSxXQUNGLEtBQUssT0FBTyxJQUFJLE1BQU0sZ0JBQWdCLFNBQVM7QUFDbkQsZ0JBQVEsSUFBSSxNQUFNLFFBQVE7QUFBQSxNQUM5QjtBQUFBLElBQ0o7QUFDQSxVQUFNLEtBQUs7QUFBQSxFQUNmO0FBQUEsRUFFTyxhQUFhO0FBQ2hCLFNBQUssT0FBTyxDQUFDLFVBQVU7QUFDbkIsWUFBTSxFQUFFLFNBQVMsVUFBVSxVQUFVLElBQUksS0FBSyxPQUFPLFlBQVk7QUFDakUsWUFBTSxVQUFVO0FBQ2hCLFlBQU0sV0FBVztBQUNqQixZQUFNLFlBQVk7QUFDbEIsVUFBSSxDQUFDLE1BQU0sV0FBVyxDQUFDLE1BQU0sV0FBVztBQUNwQyxjQUFNLFdBQ0YsTUFBTSxRQUFRLFNBQVMsTUFBTSxVQUFVLE1BQU07QUFDakQsY0FBTSxRQUFRLE1BQU0sV0FBVyxLQUFLO0FBQUEsTUFDeEM7QUFFQSxhQUFPO0FBQUEsSUFDWCxDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRU8sVUFBVTtBQTVXckI7QUE2V1EsU0FBSyxNQUFNO0FBQ1gsZUFBSyxVQUFMLG1CQUFZO0FBQ1osYUFBUyxTQUFTLEtBQUssZUFBZTtBQUNsQyxZQUFNO0FBQUEsSUFDVjtBQUFBLEVBQ0o7QUFDSjtBQXRUQSxJQUFxQixRQUFyQjtBQUFxQixNQUNWLDZCQUE2QixJQUFJLE1BQU0sb0JBQW9COzs7Ozs7Ozs7Ozs7SUY0RTdELElBQU0sQ0FBQSxFQUFDLFNBQVMsUUFBSzs7Ozs7Ozs7TUF2Q2JHLEtBQU0sQ0FBQSxFQUFDOztBQUFPLGFBQUFDOzs7Ozs7Ozs7Ozs7Ozs7OztBQVAzQixhQStDTSxRQUFBLE9BQUEsTUFBQTtBQXpDRixhQXVDTSxPQUFBLEtBQUE7Ozs7Ozs7Ozs7O1lBNUNJLElBQVcsQ0FBQTtVQUFBOzs7OztZQUdMLElBQU8sQ0FBQTtVQUFBOzs7Ozs7Ozs7Ozs7Ozs7O01BMEN0QkQsS0FBTSxDQUFBLEVBQUMsU0FBUyxRQUFLO0FBQUEsaUJBQUEsSUFBQSxRQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFuQmQsYUFnQkEsUUFBQSxLQUFBLE1BQUE7QUFMSyxhQUFvQixLQUFBLEtBQUE7QUFBQSxhQUVuQixLQUFBLEtBQUE7QUFBQSxhQUVBLEtBQUEsS0FBQTtBQUFBLGFBQXVCLEtBQUEsS0FBQTtBQUFBLGFBQXNCLEtBQUEsS0FBQTs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQWxDbkQsYUFpQkEsUUFBQSxLQUFBLE1BQUE7QUFOSyxhQUFzQyxLQUFBLEtBQUE7QUFBQSxhQUtyQyxLQUFBLEtBQUE7QUFBQSxhQUFnQyxLQUFBLE1BQUE7Ozs7Ozs7Ozs7Ozs7SUF6QmpELElBQVMsQ0FBQSxFQUFDLHFCQUFpQkUsaUJBQUEsR0FBQTs7Ozs7Ozs7Ozs7Ozs7OztRQUEzQkYsS0FBUyxDQUFBLEVBQUM7UUFBaUI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O1FBdEZyQixNQUFZLElBQUE7O01BQ25CO01BQ0E7UUFFRSxjQUFXLE1BQUE7QUFDYixVQUFNLFlBQVc7O1FBV2YsVUFBVyxPQUFhO1VBQ3BCLE9BQUksSUFBTyxzQkFBSTtBQUNyQixTQUFLLFFBQVMsVUFBSTtZQUNSLElBQUksT0FBTyxVQUNYLFVBQ0EsT0FBTyxZQUNMLFdBQ0E7QUFDUixXQUFLLFNBQVMsQ0FBQyxFQUFFLFFBQU8sTUFBQTtBQUNwQixjQUFNLFlBQVc7OztBQUl6QixTQUFLLFFBQVMsVUFBSTtBQUNkLFdBQUssU0FBUyxPQUFPLEVBQUUsUUFBTyxNQUFBO0FBQzFCLGNBQU0sTUFBSzs7O0FBSW5CLFNBQUssUUFBUyxVQUFJO1lBQ1JHLFFBQUksVUFBYSxPQUFPLFNBQVMsU0FBUyxVQUFVO0FBQzFELFdBQUssU0FBU0EsS0FBSTtBQUNsQixXQUFLLFFBQU8sTUFBQTtBQUNSLGNBQU0sV0FBVTs7O0FBSXhCLFNBQUssYUFBWTtBQUVqQixTQUFLLFFBQVMsVUFBSTtBQUNkLFdBQUssU0FBUyxZQUFZO0FBQzFCLFdBQUssV0FBVyxVQUFVLFNBQVM7QUFDbkMsV0FBSyxRQUFPLE1BQUE7QUFDUixpQkFBUyxPQUFRLENBQUFDLE9BQUM7QUFDZCxVQUFBQSxHQUFFLFlBQVMsQ0FBSUEsR0FBRTtpQkFDVkE7Ozs7QUFLbkIsU0FBSyxRQUFTLFVBQUk7QUFDZCxXQUFLLFNBQVMscUJBQXFCO0FBQ25DLFdBQUssV0FBVyxVQUFVLGlCQUFpQjtBQUMzQyxXQUFLLFFBQU8sTUFBQTtBQUNSLGlCQUFTLE9BQVEsQ0FBQUEsT0FBQztBQUNkLFVBQUFBLEdBQUUsb0JBQWlCLENBQUlBLEdBQUU7aUJBQ2xCQTs7OztBQUtuQixTQUFLLFFBQVMsVUFBSTtBQUNkLFdBQUssU0FBUyxPQUFPO0FBQ3JCLFdBQUssV0FBVyxVQUFVLGlCQUFpQjtBQUMzQyxXQUFLLFFBQU8sTUFBQTtBQUNSLGlCQUFTLE9BQVEsQ0FBQUEsT0FBQztBQUNkLFVBQUFBLEdBQUUsb0JBQWlCLENBQUlBLEdBQUU7aUJBQ2xCQTs7OztBQUtuQixTQUFLLGlCQUFpQixDQUFDOztBQUczQjs7O0FBU21CLGtCQUFTOzs7Ozs7Ozs7OztBQWxGNUIsU0FBQztZQUNPLGFBQWEsU0FBUyxPQUFPLE1BQUk7MEJBQ2pDLE9BQU8sT0FBTyxJQUFJO2dCQUNaLFVBQVUsU0FBUyxTQUFTLFNBQVM7QUFDM0MsMkNBQVcsV0FBVyxTQUFPLEVBQUksT0FBTyxLQUFLLFdBQVcsTUFBSyxDQUFBOzs7Ozs7Ozs7Ozs7Ozs7O0FLZnJFLElBQUFDLG1CQUE0QztBQWtCNUMsSUFBTSx3QkFBMEM7QUFBQSxFQUM1QyxRQUFRO0FBQ1o7QUFFQSxJQUFxQixjQUFyQixNQUE2RDtBQUFBLEVBV3pELFlBQVksUUFBNkI7QUFGekMsU0FBUSxnQkFBZ0MsQ0FBQztBQXNIekMsU0FBTyxXQUFXLENBQUMsT0FBbUIsU0FBbUI7QUFDckQsVUFBSSxPQUFPLEtBQUssT0FBTyxJQUFJLE1BQU0sc0JBQXNCLEtBQUssSUFBSTtBQUNoRSxVQUFJLFFBQVEsZ0JBQWdCLDBCQUFTLEtBQUssUUFBUSxHQUFHO0FBQ2pELGNBQU0sT0FBTyxLQUFLLE9BQU8sSUFBSSxVQUFVO0FBQUEsVUFDbkMsd0JBQU8sV0FBVyxLQUFLO0FBQUEsUUFDM0I7QUFDQSxhQUFLLFNBQVMsTUFBTSxFQUFFLFFBQVEsRUFBRSxNQUFNLEtBQUssS0FBSyxFQUFFLENBQUM7QUFBQSxNQUN2RDtBQUFBLElBQ0o7QUEzSEksU0FBSyxTQUFTO0FBQ2QsU0FBSyxRQUFRO0FBQ2IsU0FBSyxRQUFRLFNBQVMsS0FBSyxLQUFLO0FBQ2hDLFNBQUssWUFBWSxLQUFLLE1BQU07QUFDNUIsU0FBSyxjQUFjO0FBQUEsTUFDZixLQUFLLE1BQU0sVUFBVSxDQUFDLFVBQVU7QUFDNUIsYUFBSyxRQUFRO0FBQUEsTUFDakIsQ0FBQztBQUFBLElBQ0w7QUFFQSxXQUFPO0FBQUE7QUFBQSxNQUVILE9BQU8sSUFBSSxVQUFVLEdBQUcsc0JBQXNCLE1BQU07QUFDaEQsWUFBSSxPQUFPLEtBQUssT0FBTyxJQUFJLFVBQVUsY0FBYztBQUNuRCxZQUFJLENBQUMsS0FBSyxNQUFNLFFBQVE7QUFDcEIsZUFBSyxNQUFNLE9BQU8sQ0FBQyxVQUFVO0FBbkRqRDtBQW9Ed0Isa0JBQUksV0FBTSxTQUFOLG1CQUFZLFdBQVMsNkJBQU0sT0FBTTtBQUNqQyxvQkFBTSxPQUFPO0FBQUEsWUFDakI7QUFDQSxrQkFBTSxPQUFPLHNCQUFRLE1BQU07QUFDM0IsbUJBQU87QUFBQSxVQUNYLENBQUM7QUFBQSxRQUNMO0FBQUEsTUFDSixDQUFDO0FBQUEsSUFDTDtBQUVBLFdBQU8sSUFBSSxVQUFVLGNBQWMsTUFBTTtBQUNyQyxVQUFJLE9BQU8sS0FBSyxPQUFPLElBQUksVUFBVSxjQUFjO0FBQ25ELFdBQUssTUFBTSxPQUFPLENBQUMsVUFBVTtBQUN6QixjQUFNLE9BQU8sc0JBQVEsTUFBTTtBQUMzQixlQUFPO0FBQUEsTUFDWCxDQUFDO0FBQUEsSUFDTCxDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRUEsSUFBSSxPQUFPO0FBQ1AsV0FBTyxLQUFLLE1BQU07QUFBQSxFQUN0QjtBQUFBLEVBRUEsSUFBSSxPQUFPO0FBQ1AsV0FBTyxLQUFLLE1BQU07QUFBQSxFQUN0QjtBQUFBLEVBRU8sZUFBZTtBQUNsQixTQUFLLE1BQU0sT0FBTyxDQUFDLFVBQVU7QUFDekIsWUFBTSxTQUFTLENBQUMsTUFBTTtBQUN0QixhQUFPO0FBQUEsSUFDWCxDQUFDO0FBQUEsRUFDTDtBQUFBLEVBRUEsTUFBYSxPQUFPLE1BQWdCO0FBQ2hDLFVBQU0sS0FBSyxjQUFjLElBQUk7QUFDN0IsU0FBSyxNQUFNLE9BQU8sQ0FBQyxVQUFVO0FBQ3pCLFlBQU0sT0FBTztBQUNiLGFBQU87QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNMO0FBQUEsRUFFTyxZQUFZLE1BQWM7QUFDN0IsU0FBSyxNQUFNLE9BQU8sQ0FBQyxVQUFVO0FBQ3pCLFVBQUksTUFBTSxNQUFNO0FBQ1osY0FBTSxLQUFLLE9BQU87QUFBQSxNQUN0QjtBQUNBLGFBQU87QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNMO0FBQUEsRUFFQSxNQUFjLGNBQWMsTUFBZ0I7QUFDeEMsUUFBSSxPQUFPLEtBQUssT0FBTyxJQUFJLE1BQU0sc0JBQXNCLEtBQUssSUFBSTtBQUNoRSxRQUFJLFFBQVEsZ0JBQWdCLHdCQUFPO0FBQy9CLFlBQU0sSUFBSTtBQUNWLFVBQUksRUFBRSxjQUFjLE1BQU07QUFDdEIsWUFBSSxVQUFVLE1BQU0sS0FBSyxPQUFPLElBQUksTUFBTSxLQUFLLENBQUM7QUFDaEQsWUFBSSxRQUFRLFFBQVEsTUFBTSxJQUFJO0FBQzlCLFlBQUksTUFBTSxTQUFTLEtBQUssTUFBTTtBQUMxQixjQUFJLE9BQU8sTUFBTSxLQUFLLElBQUk7QUFDMUIsY0FBSSxLQUFLLFdBQVc7QUFDaEIsZ0JBQUksQ0FBQyxLQUFLLFNBQVMsS0FBSyxTQUFTLEdBQUc7QUFFaEMsb0JBQU0sS0FBSyxJQUFJLEtBQUssR0FBRyxLQUFLO0FBQzVCLG1CQUFLLE9BQU8sSUFBSSxNQUFNLE9BQU8sR0FBRyxNQUFNLEtBQUssSUFBSSxDQUFDO0FBQ2hEO0FBQUEsWUFDSjtBQUFBLFVBQ0osT0FBTztBQUVILGdCQUFJLFVBQVUsS0FBSyxjQUFjO0FBQ2pDLGlCQUFLLFlBQVk7QUFDakIsa0JBQU0sS0FBSyxJQUFJLEtBQUssR0FBRztBQUN2QixpQkFBSyxPQUFPLElBQUksTUFBTSxPQUFPLEdBQUcsTUFBTSxLQUFLLElBQUksQ0FBQztBQUFBLFVBQ3BEO0FBQUEsUUFDSjtBQUFBLE1BQ0o7QUFBQSxJQUNKO0FBQUEsRUFDSjtBQUFBLEVBRVEsZ0JBQWdCO0FBQ3BCLFdBQU8sS0FBSyxLQUFLLE9BQU8sRUFBRSxTQUFTLEVBQUUsRUFBRSxVQUFVLEdBQUcsQ0FBQztBQUFBLEVBQ3pEO0FBQUEsRUFFTyxRQUFRO0FBQ1gsU0FBSyxNQUFNLE9BQU8sQ0FBQyxVQUFVO0FBQ3pCLFlBQU0sT0FBTztBQUNiLGFBQU87QUFBQSxJQUNYLENBQUM7QUFBQSxFQUNMO0FBQUEsRUFFTyxTQUFTLE9BQW1CO0FBQy9CLFFBQUksS0FBSyxNQUFNLE1BQU07QUFDakIsWUFBTSxPQUFPLEtBQUssT0FBTyxJQUFJLFVBQVU7QUFBQSxRQUNuQyx3QkFBTyxXQUFXLEtBQUs7QUFBQSxNQUMzQjtBQUNBLFdBQUssU0FBUyxLQUFLLE1BQU0sSUFBSTtBQUFBLElBQ2pDO0FBQUEsRUFDSjtBQUFBLEVBWUEsSUFBSSxTQUFTO0FBQ1QsV0FBTyxLQUFLLE1BQU07QUFBQSxFQUN0QjtBQUFBLEVBRU8sU0FBUztBQUFBLEVBQUM7QUFBQSxFQUVWLFVBQVU7QUFDYixhQUFTLFNBQVMsS0FBSyxlQUFlO0FBQ2xDLFlBQU07QUFBQSxJQUNWO0FBQUEsRUFDSjtBQUFBLEVBRU8sS0FBSyxNQUFnQjtBQTdLaEM7QUE4S1EsVUFDSSxVQUFLLE1BQU0sU0FBWCxtQkFBaUIsY0FDakIsS0FBSyxNQUFNLEtBQUssY0FBYyxLQUFLLFdBQ3JDO0FBQ0UsV0FBSyxNQUFNLE9BQU8sQ0FBQyxVQUFVO0FBQ3pCLFlBQUksTUFBTSxNQUFNO0FBQ1osY0FBSSxPQUFPLE1BQU0sS0FBSztBQUN0QixnQkFBTSxPQUFPLEVBQUUsR0FBRyxNQUFNLEtBQUs7QUFBQSxRQUNqQztBQUNBLGVBQU87QUFBQSxNQUNYLENBQUM7QUFBQSxJQUNMO0FBQUEsRUFDSjtBQUFBLEVBRUEsTUFBYSxlQUFlO0FBRXhCLFFBQ0ksS0FBSyxPQUFPLFlBQVksRUFBRSxzQkFDMUIsS0FBSyxRQUNMLEtBQUssS0FBSyxXQUNaO0FBQ0UsVUFBSSxPQUFPLEtBQUssT0FBTyxJQUFJLE1BQU07QUFBQSxRQUM3QixLQUFLLEtBQUs7QUFBQSxNQUNkO0FBQ0EsVUFBSSxRQUFRLGdCQUFnQix3QkFBTztBQUMvQixZQUFJLElBQUk7QUFDUixhQUFLLE1BQU0sT0FBTyxDQUFDLFVBQVU7QUFDekIsY0FBSSxNQUFNLE1BQU07QUFDWixnQkFBSSxNQUFNLEtBQUssVUFBVSxHQUFHO0FBQ3hCLG9CQUFNLEtBQUssVUFBVTtBQUFBLFlBQ3pCLE9BQU87QUFDSCxvQkFBTSxLQUFLLFNBQVM7QUFBQSxZQUN4QjtBQUFBLFVBQ0o7QUFDQSxpQkFBTztBQUFBLFFBQ1gsQ0FBQztBQUNELGNBQU0sS0FBSyxlQUFlLEtBQUssS0FBSyxXQUFXLENBQUM7QUFBQSxNQUNwRDtBQUFBLElBQ0o7QUFBQSxFQUNKO0FBQUEsRUFFQSxNQUFjLGVBQWUsV0FBbUIsTUFBYTtBQXZOakU7QUF3TlEsVUFBTSxTQUFTLEtBQUssT0FBTyxZQUFZLEVBQUU7QUFFekMsUUFBSSxLQUFLLGNBQWMsTUFBTTtBQUN6QjtBQUFBLElBQ0o7QUFFQSxRQUFJLFdBQVcsS0FBSyxPQUFPLElBQUksY0FBYyxhQUFhLElBQUk7QUFDOUQsUUFBSSxVQUFVLE1BQU0sS0FBSyxPQUFPLElBQUksTUFBTSxLQUFLLElBQUk7QUFFbkQsUUFBSSxDQUFDLFdBQVcsQ0FBQyxVQUFVO0FBQ3ZCO0FBQUEsSUFDSjtBQUVBLFVBQU0sUUFBUSxRQUFRLE1BQU0sSUFBSTtBQUVoQyxhQUFTLGNBQWMsU0FBUyxhQUFhLENBQUMsR0FBRztBQUM3QyxVQUFJLFdBQVcsTUFBTTtBQUNqQixZQUFJLFNBQVMsV0FBVyxTQUFTLE1BQU07QUFDdkMsWUFBSSxPQUFPLE1BQU0sTUFBTTtBQUV2QixjQUFNLGFBQWEsc0JBQXNCLElBQUk7QUFFN0MsWUFBSSxDQUFDLFlBQVk7QUFDYjtBQUFBLFFBQ0o7QUFFQSxZQUFJLFdBQVcsY0FBYyxXQUFXO0FBQ3BDLGdCQUFNLFFBQVEsV0FBVyxLQUFLLE1BQU0sY0FBYztBQUNsRCxjQUFJLFVBQVUsTUFBTTtBQUNoQixnQkFBSSxZQUFZLE1BQU0sQ0FBQztBQUN2QixnQkFBSSxDQUFDLFFBQVEsUUFBUSxJQUFJLFVBQVUsTUFBTSxHQUFHO0FBQzVDLHFCQUFTLFVBQVU7QUFDbkIsZ0JBQUlDLFFBQU8sZUFBUSxTQUFTLE1BQU0sSUFBSTtBQUN0QyxnQkFBSSxhQUFhLFFBQVc7QUFDeEIsY0FBQUEsU0FBUSxJQUFJLFNBQVMsS0FBSztBQUFBLFlBQzlCO0FBQ0EsbUJBQU8sS0FDRixRQUFRLDJCQUEyQkEsS0FBSSxFQUN2QyxLQUFLO0FBQUEsVUFDZCxPQUFPO0FBQ0gsZ0JBQUksU0FBUyxjQUFjLE1BQU0sRUFBRTtBQUFBLGNBQy9CLFdBQVc7QUFBQSxZQUNmO0FBQ0EsbUJBQU8sS0FBSztBQUFBLGNBQ1IsT0FBTztBQUFBLGNBQ1AsR0FBRyxPQUFPO0FBQUEsWUFDZDtBQUFBLFVBQ0o7QUFFQSxnQkFBTSxNQUFNLElBQUk7QUFFaEIsZ0JBQU0sS0FBSyxPQUFPLElBQUksTUFBTSxPQUFPLE1BQU0sTUFBTSxLQUFLLElBQUksQ0FBQztBQUV6RCxlQUFLLE9BQU8sSUFBSSxjQUFjO0FBQUEsWUFDMUI7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxVQUNKO0FBRUEscUJBQUssT0FBTyxJQUFJLFVBQ1gsb0JBQW9CLDZCQUFZLE1BRHJDLG1CQUVNO0FBQ047QUFBQSxRQUNKO0FBQUEsTUFDSjtBQUFBLElBQ0o7QUFBQSxFQUNKO0FBQ0o7OztBaENwUkEsSUFBcUIsc0JBQXJCLGNBQWlELHlCQUFPO0FBQUEsRUFTcEQsTUFBTSxTQUFTO0FBQ1gsVUFBTUMsWUFBVyxNQUFNLEtBQUssU0FBUztBQUNyQyxTQUFLLGFBQWEsSUFBSSxpQkFBaUIsTUFBTUEsU0FBUTtBQUNyRCxTQUFLLGNBQWMsS0FBSyxVQUFVO0FBQ2xDLFNBQUssVUFBVSxJQUFJLFlBQVksSUFBSTtBQUNuQyxTQUFLLFFBQVEsSUFBSSxNQUFNLElBQUk7QUFDM0IsU0FBSyxRQUFRLElBQUksTUFBTSxJQUFJO0FBRTNCLFNBQUssYUFBYSxpQkFBaUIsQ0FBQyxTQUFTLElBQUksVUFBVSxNQUFNLElBQUksQ0FBQztBQUd0RSxTQUFLLGNBQWMsU0FBUyxzQkFBc0IsTUFBTTtBQUNwRCxVQUFJLEVBQUUsVUFBVSxJQUFJLEtBQUs7QUFDekIsVUFBSSxTQUFTLFVBQVUsZ0JBQWdCLGVBQWU7QUFDdEQsVUFBSSxPQUFPLFNBQVMsR0FBRztBQUNuQixrQkFBVSxtQkFBbUIsZUFBZTtBQUFBLE1BQ2hELE9BQU87QUFDSCxhQUFLLGFBQWE7QUFBQSxNQUN0QjtBQUFBLElBQ0osQ0FBQztBQUdELFVBQU0sU0FBUyxLQUFLLGlCQUFpQjtBQUNyQyxXQUFPLFlBQVksR0FBRyxPQUFPO0FBQzdCLFFBQUksMkJBQVUsRUFBRSxRQUFRLFFBQVEsT0FBTyxFQUFFLE9BQU8sS0FBSyxNQUFNLEVBQUUsQ0FBQztBQUc5RCxTQUFLLFdBQVc7QUFBQSxNQUNaLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVUsTUFBTTtBQS9DNUI7QUFnRGdCLG1CQUFLLFVBQUwsbUJBQVk7QUFBQSxNQUNoQjtBQUFBLElBQ0osQ0FBQztBQUVELFNBQUssV0FBVztBQUFBLE1BQ1osSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVSxNQUFNO0FBQ1osWUFBSSxFQUFFLFVBQVUsSUFBSSxLQUFLO0FBQ3pCLFlBQUksU0FBUyxVQUFVLGdCQUFnQixlQUFlO0FBQ3RELFlBQUksT0FBTyxTQUFTLEdBQUc7QUFDbkIsb0JBQVUsbUJBQW1CLGVBQWU7QUFBQSxRQUNoRCxPQUFPO0FBQ0gsZUFBSyxhQUFhO0FBQUEsUUFDdEI7QUFBQSxNQUNKO0FBQUEsSUFDSixDQUFDO0FBRUQsU0FBSyxXQUFXO0FBQUEsTUFDWixJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVLE1BQU07QUFyRTVCO0FBc0VnQixtQkFBSyxVQUFMLG1CQUFZO0FBQ1osWUFBSSx5QkFBTyxhQUFhO0FBQUEsTUFDNUI7QUFBQSxJQUNKLENBQUM7QUFFRCxTQUFLLFdBQVc7QUFBQSxNQUNaLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVUsTUFBTTtBQTlFNUI7QUErRWdCLG1CQUFLLFVBQUwsbUJBQVksV0FBVyxDQUFDLE1BQU07QUFDMUIsY0FBSSx5QkFBTyxlQUFlLEVBQUUsTUFBTTtBQUFBLFFBQ3RDO0FBQUEsTUFDSjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0w7QUFBQSxFQUVPLGNBQXdCO0FBdEZuQztBQXVGUSxhQUNJLFVBQUssZUFBTCxtQkFBaUIsa0JBQWlCLGlCQUFpQjtBQUFBLEVBRTNEO0FBQUEsRUFFQSxXQUFXO0FBNUZmO0FBNkZRLGVBQUssZUFBTCxtQkFBaUI7QUFDakIsZUFBSyxVQUFMLG1CQUFZO0FBQ1osZUFBSyxVQUFMLG1CQUFZO0FBQ1osZUFBSyxZQUFMLG1CQUFjO0FBQUEsRUFDbEI7QUFBQSxFQUNBLE1BQU0sZUFBZTtBQUNqQixRQUFJLEVBQUUsVUFBVSxJQUFJLEtBQUs7QUFFekIsUUFBSSxPQUE2QjtBQUNqQyxRQUFJLFNBQVMsVUFBVSxnQkFBZ0IsZUFBZTtBQUV0RCxRQUFJLE9BQU8sU0FBUyxHQUFHO0FBQ25CLGFBQU8sT0FBTyxDQUFDO0FBQUEsSUFDbkIsT0FBTztBQUNILGFBQU8sVUFBVSxhQUFhLEtBQUs7QUFDbkMsWUFBTSxLQUFLLGFBQWE7QUFBQSxRQUNwQixNQUFNO0FBQUEsUUFDTixRQUFRO0FBQUEsTUFDWixDQUFDO0FBQUEsSUFDTDtBQUVBLGNBQVUsV0FBVyxJQUFJO0FBQUEsRUFDN0I7QUFDSjsiLAogICJuYW1lcyI6IFsiZm9ybWF0IiwgImZvbGRlciIsICJ0ZW1wbGF0ZSIsICJzZXR0aW5ncyIsICJqb2luIiwgImNyZWF0ZURhaWx5Tm90ZSIsICJtb21lbnQiLCAibm93IiwgImdldERhaWx5Tm90ZSIsICJnZXRBbGxEYWlseU5vdGVzIiwgImNyZWF0ZVdlZWtseU5vdGUiLCAiZ2V0V2Vla2x5Tm90ZSIsICJnZXRBbGxXZWVrbHlOb3RlcyIsICJhcHBIYXNXZWVrbHlOb3Rlc1BsdWdpbkxvYWRlZCIsICJhcHBIYXNEYWlseU5vdGVzUGx1Z2luTG9hZGVkIiwgImltcG9ydF9vYnNpZGlhbiIsICJlbGVtZW50IiwgIl9hIiwgImVsZW1lbnQiLCAidGV4dCIsICJlbGVtZW50IiwgImRldGFjaCIsICJpbnN0YW5jZSIsICJjcmVhdGVfZnJhZ21lbnQiLCAiYXBwZW5kX3N0eWxlcyIsICJhdHRyIiwgImltcG9ydF9vYnNpZGlhbl9kYWlseV9ub3Rlc19pbnRlcmZhY2UiLCAidXBkYXRlIiwgInN1YnNjcmliZSIsICJydW4iLCAiX2EiLCAiX2IiLCAiaW1wb3J0X29ic2lkaWFuIiwgInNldHRpbmdzIiwgInRleHQiLCAiY3R4IiwgImN0eCIsICJzIiwgImNyZWF0ZV9pZl9ibG9ja180IiwgImN0eCIsICJjcmVhdGVfaWZfYmxvY2tfMyIsICJjcmVhdGVfaWZfYmxvY2tfMiIsICJpbXBvcnRfb2JzaWRpYW4iLCAiaW1wb3J0X29ic2lkaWFuIiwgImltcG9ydF9vYnNpZGlhbiIsICJpbXBvcnRfb2JzaWRpYW4iLCAic2V0dGluZ3MiLCAicyIsICJub3ciLCAidGV4dCIsICJjdHgiLCAiY3JlYXRlX2lmX2Jsb2NrXzEiLCAiY3JlYXRlX2lmX2Jsb2NrIiwgIm1vZGUiLCAicyIsICJpbXBvcnRfb2JzaWRpYW4iLCAidGV4dCIsICJzZXR0aW5ncyJdCn0K

/* Goodtime bridge for AmadeusJJ v0.4-reconstructed */
;(() => {
const O = typeof PomodoroTimerPlugin === 'undefined' ? null : require('obsidian');
const csv = text => {
  const rows=[]; let row=[], field='', quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i]; if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===','){row.push(field);field='';}else if(c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}else field+=c;}
  if(quoted)throw Error('Unclosed CSV quote'); if(field||row.length){row.push(field.replace(/\r$/,''));rows.push(row);} const head=rows.shift()||[];
  return rows.filter(r=>r.some(Boolean)).map(r=>{if(r.length!==head.length)throw Error('CSV column count mismatch');return Object.fromEntries(head.map((h,i)=>[h.trim(),r[i]]));});
};
const bool=v=>{if(v==null||v===''||v===false||v===0||v==='0'||v==='false')return false;if(v===true||v===1||v==='1'||v==='true')return true;throw Error('Invalid boolean');};
const normalize=r=>{const raw=r.end??r.timestamp; const end=typeof raw==='number'|| /^\d{10,13}$/.test(String(raw)) ? Number(raw)*(Number(raw)<1e12?1000:1): Date.parse(raw); const duration=Number(r.duration); if(!Number.isFinite(end)||!Number.isFinite(duration)||duration<=0||duration>10080)throw Error('Invalid end or duration (minutes)'); const interruptions=Number(r.interruptions??0); if(!Number.isInteger(interruptions)||interruptions<0)throw Error('Invalid interruptions');return {end:new Date(end).toISOString(),duration,label:String(r.label??r.labelName??'').trim().normalize('NFC'),notes:String(r.notes??''),interruptions,is_break:bool(r.is_break??r.isBreak),is_archived:bool(r.is_archived??r.isArchived??r.archived),...(r.source?{source:String(r.source)}:{}),...(r.taskPath?{taskPath:String(r.taskPath)}:{}),...(r.taskBlock?{taskBlock:String(r.taskBlock)}:{}),...(r.tag?{tag:String(r.tag)}:{})};};
const key=r=>Array.from(new TextEncoder().encode(JSON.stringify([r.end,r.duration,r.label,r.is_break])),b=>b.toString(16).padStart(2,'0')).join('');
const humanDuration=n=>{let sec=Math.round(n*60),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),ss=sec%60;return [h?h+'h':'',m?m+'m':'',ss?ss+'s':''].filter(Boolean).join(' ')||'0s';};
const refId=async r=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(key(r))))).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);
const refPattern=/\(gt-id:: ([a-f0-9]{32})\)/g;
const marker=r=>'<!-- goodtime:v1:'+key(r)+':'+Array.from(new TextEncoder().encode(JSON.stringify(r)),b=>b.toString(16).padStart(2,'0')).join('')+' -->';
const decode=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(s.match(/../g),x=>parseInt(x,16))));
const parse=(text,unit="minutes")=>{text=text.replace(/^\uFEFF/,'').trim();const raw=/^[\[{]/.test(text)?JSON.parse(text):csv(text);const rows=Array.isArray(raw)?raw:raw.sessions;if(!Array.isArray(rows))throw Error('Expected session array');return rows.map((r,i)=>{try{return normalize({...r,duration:Number(r.duration)/(unit==="seconds"?60:unit==="milliseconds"?60000:1)});}catch(e){throw Error(`Row ${i+1}: ${e.message}`);}});};
const safe=s=>String(s).replace(/[\r\n]+/g,' ').replace(/[<>()[\]|`]/g,' ').trim();
const records=async (vault,index={})=>{const found=new Map();for(const file of vault.getMarkdownFiles()){const content=await vault.read(file);for(const m of content.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g)){const r=normalize(decode(m[2]));if(key(r)!==m[1])throw Error('Invalid Goodtime marker in '+file.path);const lineStart=content.lastIndexOf('\n',m.index)+1;const line=content.slice(lineStart,m.index);if(!r.source)r.source=line.includes('(source:: Goodtime)')?'Goodtime':'Unknown (older marker)';found.set(m[1],r);}for(const m of content.matchAll(refPattern)){const r=index[m[1]];if(!r)throw Error('Missing session metadata '+m[1]+' in '+file.path+'; restore goodtime-session-index.json');found.set(key(r),r);}}return found;};
const columns=['end','duration','interruptions','label','notes','is_break','is_archived'];
const exportCsv=rows=>[columns.join(','),...rows.map(r=>columns.map(c=>'"'+String(r[c]).replace(/"/g,'""')+'"').join(','))].join('\r\n');
// Keep markers on the same physical line; insert into a single named section.
const insertLog=(old,line,heading='')=>{
 const nl=old.includes('\r\n')?'\r\n':'\n';
 line=line.trim().replace(/\r?\n/g,nl); if(!line)return old;
 if(!heading)return old+(old&&!old.endsWith('\n')?nl:'')+line+nl;
 const lines=old.split(/\r?\n/);let fence=null,start=-1,end=lines.length;
 for(let i=0;i<lines.length;i++){const f=lines[i].match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;continue;}if(fence)continue;const h=lines[i].match(/^(#{1,6}) +(.+?) *#* *$/);if(!h)continue;if(start>=0){end=i;break;}if(h[1].length===2&&h[2]===heading)start=i;}
 if(start<0)return old.replace(/(?:\r?\n)*$/,'')+(old?nl+nl:'')+'## '+heading+nl+line+nl;
 while(end>start+1&&!lines[end-1].trim())end--;lines.splice(end,0,line);return lines.join(nl)+(old.endsWith('\n')?'':nl);
};
const compactLog=old=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),out=[];let fence=null,previous=false,pending=[];const marked=l=>/(?:<!-- goodtime:v1:[a-f0-9]+:[a-f0-9]+ -->|\(gt-id:: [a-f0-9]{32}\))[ \t]*$/.test(l);for(const l of lines){const f=l.match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;out.push(...pending,l);pending=[];previous=false;continue;}if(previous&&!fence&&!l.trim()){pending.push(l);continue;}const m=!fence&&marked(l);if(!(previous&&m))out.push(...pending);pending=[];out.push(l);previous=m;}out.push(...pending);return out.join(nl);};
const advanceFlow=(state,now)=>{const dt=Math.max(0,now-state.at);return {...state,at:now,work:state.work+(state.mode==='work'?dt:0),rest:state.rest+(state.mode==='rest'?dt:0),budget:state.mode==='work'?state.budget+dt/state.ratio:state.mode==='rest'?Math.max(0,state.budget-dt):state.budget};};
const totals=rows=>{const out={work:0,rest:0,count:0,interruptions:0,labels:new Map(),days:new Map()};for(const r of rows){if(r.is_break){out.rest+=r.duration;continue;}out.work+=r.duration;out.count++;out.interruptions+=r.interruptions;const label=r.label||'Uncategorized';out.labels.set(label,(out.labels.get(label)||0)+r.duration);const d=new Date(r.end),day=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');out.days.set(day,(out.days.get(day)||0)+r.duration);}return out;};
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const analytics=rows=>{const result={focus:0,rest:0,workCount:0,interruptions:0,knownFocus:0,knownCount:0,knownInterruptions:0,tasks:new Map(),days:new Map(),sources:new Map()};const add=(map,key,r)=>{const v=map.get(key)||{focus:0,rest:0,count:0,interruptions:0};v[r.is_break?'rest':'focus']+=r.duration;if(!r.is_break){v.count++;v.interruptions+=r.interruptions;}map.set(key,v);};for(const r of rows){if(r.is_archived)continue;const source=r.source||'Unknown (older marker)';if(r.is_break)result.rest+=r.duration;else{result.focus+=r.duration;result.workCount++;result.interruptions+=r.interruptions;if(source==='Goodtime'){result.knownFocus+=r.duration;result.knownCount++;result.knownInterruptions+=r.interruptions;}}add(result.tasks,r.taskPath?(r.label?r.label+' · ':'')+r.taskPath+(r.taskBlock?' '+r.taskBlock:''):r.label||'Uncategorized',r);add(result.days,dayKey(new Date(r.end)),r);add(result.sources,source,r);}return result;};
if(typeof module!=='undefined'&&module.exports&&typeof PomodoroTimerPlugin==='undefined'){module.exports={parse,key,marker,normalize,exportCsv,insertLog,compactLog,advanceFlow,totals,analytics,humanDuration,refId,records};return;}
const original=PomodoroTimerPlugin.prototype.onload;
PomodoroTimerPlugin.prototype.onload=async function(){await original.call(this);const plugin=this,vault=this.app.vault;let tail=Promise.resolve();const debug=[];const event=(action,detail="")=>{debug.push({at:new Date().toISOString(),action,detail:String(detail)});if(debug.length>200)debug.shift();};const run=fn=>{tail=tail.then(fn).catch(e=>{event("Error",e.message);console.error(e);new O.Notice('Goodtime: '+e.message,10000);});return tail;};
const debugPath=O.normalizePath(plugin.manifest.dir+'/goodtime-debug.json');try{if(await vault.adapter.exists(debugPath)){const history=JSON.parse(await vault.adapter.read(debugPath));if(Array.isArray(history))debug.push(...history.slice(-200));}}catch(e){event('Debug read error',e.message);}const configPath=O.normalizePath(this.manifest.dir+'/goodtime-settings.json');
let config={folder:'Goodtime/inbox',auto:false,includeNotes:true,includeArchived:false,labels:{},dailyOverride:false,dailyFolder:"Daily Notes",dailyFormat:"YYYY-MM-DD",durationUnit:"minutes",dailySection:false,dailyHeading:"Goodtime sessions",taskSection:false,taskHeading:"Pomodoro sessions",flowRatio:5,defaultTaskPath:"",defaultTaskName:"",timerMode:"pomodoro",accent:"#6c9e78",restColor:"#6899c9",timerSize:42,compactUI:false,flowFace:"ring",timerFont:"inherit",workName:"Focus",restName:"Rest",weekStart:"1",timeFormat:"YYYY-MM-DD HH:mm",defaultLabel:"",defaultTag:""};try{if(await vault.adapter.exists(configPath))Object.assign(config,JSON.parse(await vault.adapter.read(configPath)));}catch(e){new O.Notice("Goodtime settings could not be read: "+e.message,10000);}
let saveTail=Promise.resolve();const save=()=>{const data=JSON.stringify(config,null,2);return saveTail=saveTail.catch(()=>{}).then(()=>vault.adapter.write(configPath,data));};
const indexPath=O.normalizePath(plugin.manifest.dir+'/goodtime-session-index.json');let index=Object.create(null),indexError=null;try{if(await vault.adapter.exists(indexPath)){const data=JSON.parse(await vault.adapter.read(indexPath));if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid session index');Object.assign(index,data);}}catch(e){indexError=e;event('Index error',e.message);new O.Notice('Goodtime index unavailable; restore the index before logging.');}
const remember=async r=>{if(indexError)throw indexError;const id=await refId(r);if(index[id]&&key(index[id])!==key(r))throw Error('Session ID collision');if(!index[id]||JSON.stringify(index[id])!==JSON.stringify(r)){const next={...index,[id]:r};if(Object.keys(index).length)await vault.adapter.write(indexPath+'.bak',JSON.stringify(index,null,2));await vault.adapter.write(indexPath,JSON.stringify(next,null,2));index[id]=r;}return '(gt-id:: '+id+')';};
const readRecords=()=>{if(indexError)throw indexError;return records(vault,index);};
const nameFor=mode=>mode==='WORK'?config.workName:config.restName;
const dailyFile=async date=>{if(!config.dailyFormat.trim())throw Error('Daily note format is empty');const raw=[config.dailyFolder.replace(/^\/+|\/+$/g,''),date.format(config.dailyFormat).replace(/\.md$/i,'')+'.md'].filter(Boolean).join('/');if(raw.split('/').some(x=>x==='..'||x==='.')||/[\\:*?<>|]/.test(raw))throw Error('Invalid daily note path');const path=O.normalizePath(raw);let file=vault.getAbstractFileByPath(path);if(file){if(!(file instanceof O.TFile))throw Error('Daily note path is a folder');return file;}const parts=path.split('/');parts.pop();let folder='';for(const part of parts){folder=folder?folder+'/'+part:part;if(!vault.getAbstractFileByPath(folder))await vault.createFolder(folder);}return await vault.create(path,'');};
// One destination resolver, shared by all session types. Never called by audio.
let selectedTaskPath="",selectedTaskName="",nativeTask=null;const taskFor=(task={},imported=false)=>{const t={...task};if(!imported&&selectedTaskPath){t.path=selectedTaskPath;t.name=selectedTaskName||selectedTaskPath.split("/").pop().replace(/\.md$/i,"");t.blockLink=selectedTaskName.match(/\s(\^[\w-]+)$/)?.[1]||'';t.goodtimeExplicit=true;}if(!t.path&&config.defaultTaskPath){t.path=config.defaultTaskPath;t.name=t.name||config.defaultTaskName||t.path.split('/').pop().replace(/\.md$/i,'');t.goodtimeExplicit=true;}if(!imported){t.goodtimeLabel=config.defaultLabel||t.name||t.description||'';t.goodtimeTag=config.defaultTag||'';}return t;};
const historical=async(mode,task,end)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==mode)return null;if(st.logFocused&&task.path){const f=vault.getAbstractFileByPath(task.path);if(f instanceof O.TFile&&f.extension==='md')return f;new O.Notice('Task note not found; using configured log destination: '+task.path);}
 if(st.logFile==='DAILY'&&config.dailyOverride)return dailyFile(O.moment(end));
 if(st.logFile==='DAILY'||st.logFile==='WEEKLY'){const d=require_main(),date=O.moment(end),daily=st.logFile==='DAILY';let f;try{f=daily?d.getDailyNote(date,d.getAllDailyNotes()):d.getWeeklyNote(date,d.getAllWeeklyNotes());}catch(e){if(!/folder/i.test(e.message))throw e;}return f||await(daily?d.createDailyNote(date):d.createWeeklyNote(date));}
 return new Logger(plugin).resolveLogFile({mode,task});};
const sectionFor=(file,task,imported)=>{const st=plugin.getSettings();if(st.logFocused&&task?.path===file.path)return config.taskSection?(safe(config.taskHeading)||'Pomodoro sessions'):'';return imported&&st.logFile==='DAILY'&&config.dailySection?(safe(config.dailyHeading)||'Goodtime sessions'):'';};
const fallbackText=log=>{const f=t=>O.moment(t).format(config.timeFormat);return `- ${log.mode==='WORK'?'🍅':'🥤'} (pomodoro::${log.mode}) (duration:: ${humanDuration(log.duration)}) (begin:: ${f(log.begin)}) - (end:: ${f(log.end)})`;};
const renderLog=async(log,file)=>{const format=plugin.getSettings().logFormat;if(format==='VERBOSE')return fallbackText(log);if(format==='SIMPLE')return `- ${nameFor(log.mode)} · ${humanDuration(log.duration)} · ${O.moment(log.end).format(config.timeFormat)}`;let line='';try{line=await new Logger(plugin).toText({...log,finished:true},file);}catch(e){event('Format fallback',e.message);}if(typeof line!=='string'||!line.trim()){event('Format fallback','Empty custom format; used Verbose');return fallbackText(log);}if(format==='SIMPLE')line='- '+line.trim();if(format==='VERBOSE')line=line.replace(/\(duration::\s*[\d.]+m\)/,`(duration:: ${humanDuration(log.duration)})`);return line.trim();};
let lastPath=config.lastPath||'';const writtenNotice=file=>{lastPath=file.path;event("Saved session",file.path);config.lastPath=file.path;save().catch(e=>console.warn('Could not save last log path',e));new O.Notice('Pomodoro saved: '+file.path,7000);};
const writeNativeRaw=async(ctx)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==ctx.mode)return;const task=ctx.task?.goodtimeFrozen?ctx.task:taskFor(ctx.task),end=ctx.goodtimeSegment?.end??Date.now(),duration=ctx.goodtimeSegment?.duration??Number(ctx.elapsed)/60000;if(!Number.isFinite(duration)||duration<1/60)return;if(!ctx.goodtimeSegment&&ctx.elapsed<ctx.count)return;const file=await historical(ctx.mode,task,end);if(!file)throw Error('No log destination. Select Daily note or a log file.');const begin=ctx.goodtimeSegment?.begin??end-duration*60000;const log={mode:ctx.mode,duration,begin,end,session:ctx.duration??duration,task,finished:true};const r=normalize({end,duration,label:task.goodtimeLabel??(task.name||task.description||''),is_break:ctx.mode==='BREAK',source:ctx.goodtimeSegment?.source||'Obsidian',taskPath:task.path||'',taskBlock:task.blockLink||task.blockId||task.id||'',tag:task.goodtimeTag||''});const existing=await readRecords();if(existing.has(key(r)))return file;const ref=await remember(r),line=await renderLog(log,file),tag=safe(r.tag||'').replace(/^#+/,'').replace(/[^\p{L}\p{N}_/-]+/gu,'-');await vault.process(file,old=>old.includes(ref)||old.includes('<!-- goodtime:v1:'+key(r)+':')?old:insertLog(old,line+(r.label?' (label:: '+safe(r.label)+')':'')+(tag?' #'+tag:'')+' '+ref,sectionFor(file,task,false)));writtenNotice(file);return file;};
const pendingPath=O.normalizePath(plugin.manifest.dir+'/goodtime-pending.json');let pending=[];try{if(await vault.adapter.exists(pendingPath)){const stored=JSON.parse(await vault.adapter.read(pendingPath));if(Array.isArray(stored))pending=stored;}}catch(e){new O.Notice('Pending log recovery file could not be read: '+e.message);}
const persistPending=()=>vault.adapter.write(pendingPath,JSON.stringify(pending,null,2));
const writeNative=async(ctx)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==ctx.mode)return;if(st.logFile==='NONE'&&!st.logFocused)return;const end=ctx.goodtimeSegment?.end??Date.now(),duration=ctx.goodtimeSegment?.duration??Number(ctx.elapsed)/60000;if(!Number.isFinite(duration)||duration<1/60||(!ctx.goodtimeSegment&&ctx.elapsed<ctx.count))return;const task=ctx.task?.goodtimeFrozen?ctx.task:taskFor(ctx.task);const snapshot={mode:ctx.mode,task:{name:task.name||task.description||'',path:task.path||'',description:task.description||'',goodtimeLabel:task.goodtimeLabel,goodtimeTag:task.goodtimeTag,blockId:task.blockLink||task.blockId||task.id,goodtimeFrozen:true},elapsed:duration*60000,count:duration*60000,duration:ctx.duration??duration,goodtimeSegment:{begin:ctx.goodtimeSegment?.begin??end-duration*60000,end,duration,source:ctx.goodtimeSegment?.source||'Obsidian'}};const id=key(normalize({end,duration,label:snapshot.task.goodtimeLabel??snapshot.task.name,is_break:ctx.mode==='BREAK'}));if(!pending.some(x=>x.id===id))pending.push({id,ctx:snapshot});try{await persistPending();}catch(e){console.warn('Could not persist pending session',e);new O.Notice('Pending log backup failed; attempting direct write.');}try{const file=await writeNativeRaw({...ctx,goodtimeSegment:snapshot.goodtimeSegment,task:{...task,goodtimeFrozen:true}});if(file){pending=pending.filter(x=>x.id!==id);await persistPending().catch(e=>console.warn('Could not clear recovery file',e));}return file;}catch(e){throw Error('Session retained for retry: '+e.message);}};
const retryPending=()=>run(async()=>{const seen=await readRecords();let done=0;for(const item of [...pending]){try{if(seen.has(item.id)||await writeNativeRaw(item.ctx)){pending=pending.filter(x=>x.id!==item.id);done++;}}catch(e){console.warn('Retry failed',e);}}await persistPending();if(done)new O.Notice(`Recovered ${done} sessions; ${pending.length} pending.`);event('Recovery',`${done} recovered, ${pending.length} pending`);});plugin.addCommand({id:'goodtime-retry-logs',name:'Retry unsaved session logs',callback:retryPending});plugin.registerInterval(window.setInterval(()=>{if(pending.length)retryPending();},60000));if(pending.length)new O.Notice(`${pending.length} unsaved sessions. Use Retry unsaved session logs.`,10000);
const timer=plugin.timer;
// Use the original bundled sound and custom-file resource URL; surface playback errors.
if(timer&&typeof Timer!=='undefined'&&Timer.DEFAULT_NOTIFICATION_AUDIO){timer.playAudio=function(){try{let audio=Timer.DEFAULT_NOTIFICATION_AUDIO;const path=plugin.getSettings().customSound;if(path){const file=vault.getAbstractFileByPath(path);if(file instanceof O.TFile)audio=new Audio(vault.getResourcePath(file));else new O.Notice('Custom notification audio not found; using default.');}audio.currentTime=0;const playing=audio.play();playing?.catch(e=>{console.error(e);new O.Notice('Notification audio failed: '+e.message,8000);});return playing;}catch(e){console.error(e);new O.Notice('Notification audio failed: '+e.message,8000);}};}

if(timer&&typeof timer.createLogContext==='function'){const create=timer.createLogContext.bind(timer);timer.createLogContext=state=>{const ctx=create(state);ctx.task={...(nativeTask||taskFor(ctx.task)),goodtimeFrozen:true};return ctx;};}
if(timer?.logger)timer.logger.log=ctx=>{const end=Date.now(),elapsed=Number(ctx.elapsed);const snapshot={...ctx,task:{...ctx.task},...(elapsed>=ctx.count?{goodtimeSegment:{duration:elapsed/60000,begin:end-elapsed,end}}:{})};return run(()=>writeNative(snapshot));};
if(timer&&typeof timer.notify==='function')timer.notify=function(state){const text=`${state.mode==='WORK'?'🍅':'🥤'} ${nameFor(state.mode)} complete`;if(plugin.getSettings().notificationSound)try{this.playAudio();}catch(e){console.error(e);new O.Notice('Sound failed: '+e.message);}try{if(plugin.getSettings().useSystemNotification){const N=require('electron').remote.Notification;new N({title:'Pomodoro Timer',body:text,silent:true}).show();}else new O.Notice(text);}catch(e){new O.Notice(text);console.warn('System notification unavailable',e);}};
if(timer&&typeof timer.processLog==='function')timer.processLog=function(ctx){const end=Date.now(),snapshot={...ctx,task:{...ctx.task},goodtimeSegment:{duration:ctx.elapsed/60000,begin:end-ctx.elapsed,end}};return run(async()=>{await writeNative(snapshot);if(ctx.mode==='WORK'&&!ctx.task?.goodtimeExplicit)try{await plugin.tracker?.updateActual();}catch(e){console.warn('Task counter update failed',e);}});};
if(timer&&typeof timer.timeup==='function'){
 const timeup=timer.timeup.bind(timer),reset=timer.reset.bind(timer),start=timer.start.bind(timer),toggleMode=timer.toggleMode.bind(timer);let checkpoint=null;const nativePath=O.normalizePath(plugin.manifest.dir+'/goodtime-native-state.json');
 try{if(await vault.adapter.exists(nativePath)){const saved=JSON.parse(await vault.adapter.read(nativePath));const st=saved.state;if(st?.inSession&&['WORK','BREAK'].includes(st.mode)&&Number.isFinite(st.elapsed)&&st.elapsed>=0&&Number.isFinite(st.count)&&st.count>0){nativeTask=saved.task||null;checkpoint=saved.checkpoint||null;timer.update(current=>({...current,mode:st.mode,elapsed:st.elapsed,count:st.count,duration:st.duration,startTime:st.startTime,inSession:true,running:false}));event('Pomodoro recovered','Paused; offline time excluded');}}}catch(e){event('Pomodoro recovery error',e.message);}
 const saveNativeState=()=>vault.adapter.write(nativePath,JSON.stringify({state:timer.state,task:nativeTask,checkpoint}));plugin.registerInterval(window.setInterval(()=>run(saveNativeState),5000));
 const segment=(ctx,elapsed,begin,end)=>({...ctx,goodtimeSegment:{duration:elapsed/60000,begin,end}});
 const flush=()=>{const st=timer.state;if(!checkpoint||checkpoint.start!==st.startTime)return false;const remaining=st.elapsed-checkpoint.elapsed;const c=checkpoint;checkpoint=null;if(remaining>=1000){const ctx=timer.createLogContext(st);run(()=>writeNative(segment(ctx,remaining,c.end,Date.now())));}return true;};
 timer.timeup=function(){const st=this.state;if(st.continueAfterZero&&(!checkpoint||checkpoint.start!==st.startTime)){const ctx=this.createLogContext(st),end=Date.now();checkpoint={start:st.startTime,elapsed:st.elapsed,end};const saved=segment(ctx,st.elapsed,st.startTime,end);run(async()=>{await writeNative(saved);if(ctx.mode==='WORK'&&!ctx.task?.goodtimeExplicit)try{await plugin.tracker?.updateActual();}catch(e){console.warn(e);}});}const result=timeup();run(saveNativeState);return result;};
 timer.reset=function(){if(flush()){this.update(st=>({...st,elapsed:0}));}const result=reset();nativeTask=null;run(saveNativeState);return result;};
 timer.toggleMode=function(cb){flush();nativeTask=null;const result=toggleMode(cb);run(saveNativeState);return result;};
 timer.start=function(){if(flow.mode!=='idle'){new O.Notice('Finish the Flow Timer before starting Pomodoro.');return;}if(!this.state.inSession){nativeTask=null;nativeTask=taskFor(this.createLogContext(this.state).task);}const result=start();run(saveNativeState);return result;};
 const pause=timer.pause.bind(timer);timer.pause=function(){const result=pause();run(saveNativeState);return result;};
}


const importText=async (text,preview=false,sharedSeen=null)=>{const rows=parse(text,config.durationUnit),seen=sharedSeen||await readRecords(),logger=new Logger(plugin);let added=0,skipped=0,conflicts=0;const details=[];const candidates=new Set([...seen.values()].map(r=>r.end+"|"+r.is_break));for(const r of rows){const id=key(r),s=plugin.getSettings(),mode=r.is_break?'BREAK':'WORK';if(seen.has(id)){const prior=seen.get(id);if(prior.interruptions!==r.interruptions||(config.includeNotes&&prior.notes!==r.notes)||prior.is_archived!==r.is_archived){conflicts++;details.push("Changed metadata: "+r.end+" "+r.label);}else skipped++;continue;}if((!config.includeArchived&&r.is_archived)||(s.logLevel!=='ALL'&&s.logLevel!==mode)){skipped++;continue;}if(candidates.has(r.end+"|"+r.is_break)){conflicts++;details.push("Possible edited session: "+r.end+" "+r.label);continue;}if(preview){added++;seen.set(id,r);candidates.add(r.end+"|"+r.is_break);continue;}const end=Date.parse(r.end),begin=end-r.duration*60000,date=O.moment(end);const mapped=Object.prototype.hasOwnProperty.call(config.labels,r.label)?config.labels[r.label]:{};const task=taskFor({...DEFAULT_TASK,path:mapped.path||'',name:mapped.name||r.label,description:mapped.name||r.label},true);const file=await historical(mode,task,end);if(!file)throw Error('Enable logging and configure a destination first');const log={mode,duration:r.duration,begin,end,session:r.duration,task,finished:true,goodtime:r};let line=await renderLog(log,file);const tag=safe(mapped.tag||r.label).replace(/[^\p{L}\p{N}_/-]+/gu,'-');line+=' (source:: '+safe(r.source||'Goodtime')+') (label:: '+safe(r.label)+') (interruptions:: '+r.interruptions+')'+(tag?' #goodtime/'+tag:'')+(config.includeNotes&&r.notes?' (notes:: '+safe(r.notes)+')':'');const stored={...r,notes:config.includeNotes?r.notes:'',source:r.source||'Goodtime',taskPath:task.path||r.taskPath||''};const ref=await remember(stored);let written=false;await vault.process(file,old=>{if(old.includes(ref)||old.includes('<!-- goodtime:v1:'+id+':'))return old;written=true;return insertLog(old,line+' '+ref,sectionFor(file,task,true));});seen.set(id,stored);candidates.add(r.end+"|"+r.is_break);if(written){added++;lastPath=file.path;}else skipped++;}if(!preview){event('Import',`${added} imported, ${skipped} skipped, ${conflicts} conflicts`);if(lastPath){config.lastPath=lastPath;await save();}new O.Notice(`Goodtime: ${added} imported, ${skipped} skipped, ${conflicts} conflicts`,8000);}return {added,skipped,conflicts,details};};
const scan=()=>run(async()=>{const prefix=config.folder.replace(/^\/+|\/+$/g,'');const seen=await readRecords();for(const f of vault.getFiles().filter(f=>(!prefix||f.path.startsWith(prefix+'/'))&&/^(csv|json)$/i.test(f.extension))){try{await importText(await vault.read(f),false,seen);}catch(e){new O.Notice(f.path+": "+e.message,10000);}}});
this.addCommand({id:'goodtime-import',name:'Goodtime: Import JSON or CSV',callback:()=>{const input=document.createElement('input');input.type='file';input.accept='.csv,.json';input.onchange=()=>{const f=input.files?.[0];if(f)run(async()=>{const text=await f.text();const report=await importText(text,true);const modal=new O.Modal(plugin.app);modal.contentEl.createEl("h2",{text:"Goodtime import preview"});modal.contentEl.createEl("p",{text:`${report.added} new, ${report.skipped} skipped, ${report.conflicts} conflicts. Conflicts are not overwritten.`});for(const detail of report.details.slice(0,50))modal.contentEl.createEl("p",{text:detail});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText("Import new sessions").setCta().onClick(()=>{modal.close();run(()=>importText(text));})).addButton(b=>b.setButtonText("Cancel").onClick(()=>modal.close()));modal.open();});};input.click();}});
this.addCommand({id:'goodtime-scan',name:'Goodtime: Import inbox folder',callback:scan});
const collect=async()=>{const imported=await readRecords();const all=new Map(imported);for(const f of vault.getMarkdownFiles()){const text=await vault.read(f);for(const line of text.split('\n')){if(line.includes('(source:: Goodtime)')||line.includes('goodtime:v1:')||line.includes('(gt-id:: '))continue;const m=line.match(/\(pomodoro::(WORK|BREAK)\).*?\(duration::\s*([\d.]+)m\).*?\(end::\s*(\d{4}-\d\d-\d\d \d\d:\d\d)\)/);if(!m)continue;try{const r=normalize({end:O.moment(m[3],'YYYY-MM-DD HH:mm',true).toISOString(),duration:Number(m[2]),is_break:m[1]==='BREAK',source:'Legacy Obsidian'});all.set(key(r),r);}catch(e){console.warn('Skipped invalid legacy Pomodoro log',f.path,e);}}}return [...all.values()].sort((a,b)=>a.end.localeCompare(b.end));};
for(const format of ['csv','json'])this.addCommand({id:'goodtime-export-'+format,name:'Goodtime: Export sessions as '+format.toUpperCase(),callback:()=>run(async()=>{const rows=await collect();const path='goodtime-export-'+Date.now()+'.'+format;await vault.create(path,format==='csv'?exportCsv(rows):JSON.stringify({sessions:rows.map(r=>Object.fromEntries(columns.map(c=>[c,r[c]])))},null,2));new O.Notice('Exported '+rows.length+' sessions to '+path);})});
plugin.addCommand({id:'goodtime-export-history',name:'Export enriched focus history as JSON',callback:()=>run(async()=>{const rows=await collect(),path='focus-history-'+Date.now()+'.json';await vault.create(path,JSON.stringify({sessions:rows},null,2));new O.Notice('Exported '+rows.length+' sessions to '+path);})});
const folderPaths=()=>{const out=[];O.Vault.recurseChildren(vault.getRoot(),f=>{if(f instanceof O.TFolder)out.push(f.path==='/'?'':f.path);});return out;};
const suggest=(setting,value,change,paths)=>{setting.addText(t=>{const input=t.inputEl;t.setValue(value||'');if(typeof O.AbstractInputSuggest==='function'){class PathSuggest extends O.AbstractInputSuggest{getSuggestions(query){const q=query.toLowerCase().trim().split(/\s+/),all=[...new Set(paths())],matches=all.filter(p=>q.every(k=>p.toLowerCase().includes(k))).sort((a,b)=>a.localeCompare(b)).slice(0,60).map(path=>({path,manual:false}));if(query.trim()&&!all.includes(query.trim()))matches.push({path:query.trim(),manual:true});return matches;}renderSuggestion(item,el){el.setText(item.manual?'Use typed path: '+item.path:item.path||'(Vault root)');}selectSuggestion(item){this.setValue(item.path);change(item.path);this.close();}}const picker=new PathSuggest(plugin.app,input);picker.limit=61;return;}const doc=input.ownerDocument,wrap=doc.createElement('div');wrap.style.cssText='position:relative;min-width:180px;flex:1';input.parentNode.insertBefore(wrap,input);wrap.appendChild(input);input.style.width='100%';const menu=wrap.createDiv({cls:'suggestion-container'});menu.style.cssText='position:absolute;top:100%;left:0;right:0;z-index:100;max-height:230px;overflow:auto;background:var(--background-primary);border:1px solid var(--background-modifier-border);border-radius:6px;box-shadow:var(--shadow-s)';menu.hidden=true;menu.style.display='none';input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');menu.setAttribute('role','listbox');let matches=[],active=0,committed=value||'';const close=()=>{menu.hidden=true;menu.style.display='none';input.setAttribute('aria-expanded','false');};const choose=p=>{input.value=p;committed=p;change(p);close();};const refresh=()=>{menu.empty();const q=input.value.toLowerCase().trim().split(/\s+/);matches=[...new Set(paths())].filter(p=>q.every(k=>p.toLowerCase().includes(k))).sort((a,b)=>a.localeCompare(b)).slice(0,60);active=0;for(const p of matches){const item=menu.createDiv({cls:'suggestion-item',text:p||'(Vault root)'});item.setAttribute('role','option');item.addEventListener('mousedown',e=>e.preventDefault());item.onclick=()=>choose(p);}if(!matches.length)menu.createDiv({text:'No matches. Enter to use typed path.'});menu.hidden=false;menu.style.display='block';input.setAttribute('aria-expanded','true');highlight();};const highlight=()=>Array.from(menu.querySelectorAll('[role=option]')).forEach((el,i)=>{el.classList.toggle('is-selected',i===active);el.setAttribute('aria-selected',String(i===active));});input.addEventListener('focus',refresh);input.addEventListener('input',refresh);input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value=committed;close();}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(menu.hidden)refresh();else active=Math.max(0,Math.min(matches.length-1,active+(e.key==='ArrowDown'?1:-1)));highlight();menu.children[active]?.scrollIntoView({block:'nearest'});}else if(e.key==='Enter'){e.preventDefault();choose(!menu.hidden&&matches.length?matches[active]:input.value.trim());}});input.addEventListener('blur',()=>{if(!menu.hidden){input.value=committed;close();}});});};
const tab=this.settingTab;const display=tab.display.bind(tab);let activeSettings='Logging';tab.display=function(){display();const root=this.containerEl,originalNodes=Array.from(root.children),nav=root.createDiv({cls:'gt-settings-nav'});nav.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px';root.prepend(nav);const panels=new Map();const panel=name=>{if(!panels.has(name))panels.set(name,root.createDiv());return panels.get(name);};let group='Timer';for(const node of originalNodes){if(node.classList.contains('setting-item-heading')){const title=node.querySelector('.setting-item-name')?.textContent?.trim();group=title==='Log'?'Logging':title==='Notification'?'Notifications':title==='Task'?'Tasks':title||'Timer';}panel(group).appendChild(node);}let el=panel('Logging');const logFileRow=Array.from(el.querySelectorAll('.setting-item')).find(n=>n.querySelector('.setting-item-name')?.textContent==='Log File');const logSelect=logFileRow?.querySelector('select');if(logSelect&&!Array.from(logSelect.options).some(o=>o.value==='DAILY')){const opt=logSelect.ownerDocument.createElement('option');opt.value='DAILY';opt.textContent='Daily note (custom override)';logSelect.appendChild(opt);logSelect.value=plugin.getSettings().logFile;}const toggle=(key,label,desc='')=>new O.Setting(el).setName(label).setDesc(desc).addToggle(t=>t.setValue(config[key]).onChange(v=>{config[key]=v;run(save);}));const text=(key,label)=>new O.Setting(el).setName(label).addText(t=>t.setValue(config[key]).onChange(v=>{config[key]=v.trim();run(save);}));const folder=(key,label)=>suggest(new O.Setting(el).setName(label),config[key],v=>{config[key]=v.trim();run(save);},folderPaths);
 toggle('dailyOverride','Override daily note location');folder('dailyFolder','Daily note folder');text('dailyFormat','Daily note filename format');toggle('dailySection','Separate Goodtime section in daily notes');text('dailyHeading','Goodtime daily section heading');toggle('taskSection','Separate session section in task files','Applies when Prefer saving to task file is enabled.');text('taskHeading','Task file section heading');suggest(new O.Setting(el).setName('Default task note').setDesc('Used if no tracked task is selected and Prefer saving to task file is on.'),config.defaultTaskPath,v=>{config.defaultTaskPath=v;run(save);},()=>vault.getMarkdownFiles().map(f=>f.path));text('defaultTaskName','Default task name');el=panel('Goodtime');folder('folder','Inbox folder');toggle('auto','Automatic inbox scan');toggle('includeNotes','Preserve notes');toggle('includeArchived','Include archived sessions');new O.Setting(el).setName('Import duration unit').addDropdown(d=>d.addOption('minutes','Minutes').addOption('seconds','Seconds').addOption('milliseconds','Milliseconds').setValue(config.durationUnit).onChange(v=>{config.durationUnit=v;run(save);}));
 el=panel('Flow');new O.Setting(el).setName('Flow Timer work : rest ratio').setDesc('Enter work units per one rest unit (e.g. 3 or 5). Changes apply to the next flow session.').addText(t=>{t.setValue(String(config.flowRatio));t.inputEl.type='number';t.inputEl.min='1';t.inputEl.max='100';t.inputEl.addEventListener('change',()=>{const n=Number(t.inputEl.value);if(!Number.isFinite(n)||n<1||n>100){t.setValue(String(config.flowRatio));new O.Notice('Enter a ratio between 1 and 100');return;}config.flowRatio=n;run(save);});});
 el=panel('Mappings');new O.Setting(el).setName('Goodtime label mappings').setHeading();for(const [label,m] of Object.entries(config.labels)){const section=el.createDiv();let draft={label,...m};new O.Setting(section).setName('Goodtime label').addText(t=>t.setValue(label).onChange(v=>draft.label=v));for(const [k,name] of [['tag','Obsidian tag'],['name','Task display name']])new O.Setting(section).setName(name).addText(t=>t.setValue(m[k]||'').onChange(v=>draft[k]=v));suggest(new O.Setting(section).setName('Task note'),m.path||'',v=>draft.path=v,()=>vault.getMarkdownFiles().map(f=>f.path));new O.Setting(section).addButton(b=>b.setButtonText('Save mapping').onClick(()=>{const n=draft.label.trim();if(!n||(n!==label&&Object.prototype.hasOwnProperty.call(config.labels,n))){new O.Notice('Enter a unique label');return;}delete config.labels[label];Object.defineProperty(config.labels,n,{value:{tag:draft.tag||'',name:draft.name||'',path:draft.path||''},enumerable:true,writable:true,configurable:true});run(save);tab.display();})).addButton(b=>b.setButtonText('Remove').onClick(()=>{delete config.labels[label];run(save);tab.display();}));}new O.Setting(el).addButton(b=>b.setButtonText('Add label mapping').onClick(()=>{let n='New label',i=1;while(Object.prototype.hasOwnProperty.call(config.labels,n))n='New label '+i++;config.labels[n]={tag:'',name:'',path:''};run(save);tab.display();}));
 el=panel('Naming & time');text('workName','Work name');text('restName','Break name');text('timeFormat','Date/time format (Moment syntax)');new O.Setting(el).setName('First day of week').addDropdown(d=>{['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].forEach((v,i)=>d.addOption(String(i),v));d.setValue(config.weekStart).onChange(v=>{config.weekStart=v;run(save);});});text('defaultLabel','Default session label');text('defaultTag','Default session tag');
 el=panel('Debug');el.createEl('p',{text:'Goodtime Bridge v0.4 reconstructed | pending: '+pending.length+' | last log: '+(lastPath||'none')});const diagnostics=()=>JSON.stringify({version:'0.4-reconstructed',lastPath,pending:pending.length,indexEntries:Object.keys(index).length,events:debug},null,2);el.createEl('pre',{text:diagnostics()}).style.whiteSpace='pre-wrap';new O.Setting(el).addButton(b=>b.setButtonText('Refresh').onClick(()=>tab.display())).addButton(b=>b.setButtonText('Copy diagnostics').onClick(()=>navigator.clipboard.writeText(diagnostics())));
 el=panel('Appearance');for(const [k,label] of [['accent','Focus color'],['restColor','Rest color']])new O.Setting(el).setName(label).addColorPicker(c=>c.setValue(config[k]).onChange(v=>{config[k]=v;run(save);paintFlow();}));new O.Setting(el).setName('Flow timer digits size').addSlider(t=>t.setLimits(24,64,2).setValue(config.timerSize).setDynamicTooltip().onChange(v=>{config.timerSize=v;run(save);paintFlow();}));new O.Setting(el).setName('Flow timer face').addDropdown(d=>d.addOption('ring','Ring').addOption('digits','Minimal digits').setValue(config.flowFace).onChange(v=>{config.flowFace=v;run(save);paintFlow();}));new O.Setting(el).setName('Timer font').addDropdown(d=>d.addOption('inherit','Theme default').addOption('monospace','Monospace').addOption('system-ui','System sans').setValue(config.timerFont).onChange(v=>{config.timerFont=v;run(save);paintFlow();}));toggle('compactUI','Compact dashboard / flow layout');new O.Setting(el).setName('Reset appearance').addButton(b=>b.setButtonText('Reset').onClick(()=>{Object.assign(config,{accent:'#6c9e78',restColor:'#6899c9',timerSize:42,compactUI:false,flowFace:"ring",timerFont:"inherit"});run(save);paintFlow();tab.display();}));
 if(!panels.has(activeSettings))activeSettings=panels.keys().next().value;const select=name=>{activeSettings=name;for(const [k,p] of panels){p.hidden=k!==name;p.style.display=k===name?'':'none';}for(const b of nav.children)b.classList.toggle('mod-cta',b.textContent===name);};for(const name of panels.keys())nav.createEl('button',{text:name}).onclick=()=>select(name);select(activeSettings);};
let flow={mode:'idle',at:Date.now(),work:0,rest:0,budget:0,ratio:5},segmentStart=0,flowTask=null,flowSuspended=false,flowSegmentMs=0,flowSavedAt=0;const flowPath=O.normalizePath(plugin.manifest.dir+'/goodtime-flow-state.json');try{if(await vault.adapter.exists(flowPath)){const saved=JSON.parse(await vault.adapter.read(flowPath));if(['work','rest'].includes(saved.flow?.mode)&&Number.isFinite(saved.segmentMs)&&saved.segmentMs>=0){flow={...saved.flow,at:Date.now()};flowTask=saved.task;flowSegmentMs=saved.segmentMs;flowSavedAt=saved.savedAt||saved.flow.at;flowSuspended=true;event('Flow recovered','Suspended until resumed');}}}catch(e){event('Flow recovery error',e.message);}const saveFlow=()=>vault.adapter.write(flowPath,JSON.stringify({flow,task:flowTask,savedAt:flowSuspended?flowSavedAt:flow.at,segmentMs:flowSuspended?flowSegmentMs:flow.mode==='idle'?0:Math.max(0,flow.at-segmentStart)}));const fmt=ms=>{const n=Math.floor(ms/1000);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':');};
const flowStatus=plugin.addStatusBarItem(),flowPanels=new Set();const paintFlow=()=>{for(const leaf of plugin.app.workspace?.getLeavesOfType(typeof VIEW_TYPE_TIMER!=='undefined'?VIEW_TYPE_TIMER:'timer-view')||[])if(leaf.view.goodtimeNormal){leaf.view.goodtimeNormal.style.setProperty('--pomodoro-timer-color',config.accent);leaf.view.goodtimeNormal.style.fontFamily=config.timerFont;}const text=flow.mode==='idle'?'Flow: idle':`Flow ${flow.mode} ${fmt(flow.work)} | rest ${fmt(flow.budget)}`;flowStatus.setText(text);for(const p of flowPanels){p.clock.setText(fmt(flow.mode==='rest'?flow.budget:flow.work));p.clock.style.color=flow.mode==='rest'?config.restColor:config.accent;p.clock.style.fontSize=config.timerSize+'px';p.clock.style.fontFamily=config.timerFont;p.clock.style.border=config.flowFace==='ring'?'4px solid '+(flow.mode==='rest'?config.restColor:config.accent):'none';p.clock.style.borderRadius=config.flowFace==='ring'?'50%':'0';p.clock.style.width=config.flowFace==='ring'?'min(100%, 220px)':'100%';p.clock.style.aspectRatio=config.flowFace==='ring'?'1':'auto';p.clock.style.display='grid';p.clock.style.placeItems='center';p.clock.style.margin='8px auto';p.el.style.padding=config.compactUI?'4px':'12px';p.info.setText(`${flowSuspended?'RECOVERED · PAUSED':flow.mode.toUpperCase()}\n${config.workName} ${fmt(flow.work)}\n${config.restName} used ${fmt(flow.rest)}\nAvailable ${fmt(flow.budget)}`);p.info.style.whiteSpace='pre-line';p.clock.style.fontSize=`clamp(18px, 12cqw, ${config.timerSize}px)`;p.el.style.containerType='inline-size';p.el.style.minWidth='0';p.start.disabled=flow.mode==='work'&&!flowSuspended;p.pause.disabled=flow.mode!=='work'&&!flowSuspended;p.finish.disabled=flow.mode==='idle';}};
const flowSwitch=next=>{const now=Date.now();if(flowSuspended){const mode=flow.mode==='work'?'WORK':'BREAK',duration=flowSegmentMs/60000,end=flowSavedAt,begin=end-flowSegmentMs,task=flowTask;if(duration>=1/60)run(()=>writeNative({mode,task,elapsed:duration*60000,duration,count:0,goodtimeSegment:{duration,begin,end,source:'Flow'}}));flowSuspended=false;flow.at=now;flow.mode=next;segmentStart=now;paintFlow();run(saveFlow);return;}if(flow.mode==='idle'){if(next!=='work')return;if(timer?.state?.inSession){new O.Notice('Reset the Pomodoro timer first.');return;}flow={mode:'work',at:now,work:0,rest:0,budget:0,ratio:Math.min(100,Math.max(1,Number(config.flowRatio)||5))};flowTask=taskFor({...DEFAULT_TASK,...plugin.tracker?.task,path:plugin.tracker?.task?.path||plugin.tracker?.file?.path||''});flowTask.goodtimeFrozen=true;segmentStart=now;paintFlow();run(saveFlow);return;}flow=advanceFlow(flow,now);if(next===flow.mode)return;const mode=flow.mode==='work'?'WORK':'BREAK',duration=(now-segmentStart)/60000,begin=segmentStart,task=flowTask;if(duration>=1/60)run(()=>writeNative({mode,task,elapsed:duration*60000,startTime:begin,duration,count:0,goodtimeSegment:{duration,begin,end:now,source:'Flow'}}));flow.mode=next;segmentStart=now;paintFlow();run(saveFlow);};
const mountFlow=el=>{const clock=el.createDiv();clock.style.cssText='font-weight:600;text-align:center;font-variant-numeric:tabular-nums';const info=el.createDiv();info.style.cssText='text-align:center;color:var(--text-muted);margin:8px 0';const controls=el.createDiv();controls.style.cssText='display:flex;gap:6px;flex-wrap:wrap;justify-content:center';const start=controls.createEl('button',{text:'Start / resume'}),pause=controls.createEl('button',{text:'Pause / rest'}),finish=controls.createEl('button',{text:'Finish'});start.onclick=()=>flowSwitch('work');pause.onclick=()=>flowSwitch('rest');finish.onclick=()=>flowSwitch('idle');const p={el,clock,info,start,pause,finish};flowPanels.add(p);paintFlow();return p;};
const selectMode=(mode)=>{config.timerMode=mode;run(save);for(const leaf of plugin.app.workspace?.getLeavesOfType(typeof VIEW_TYPE_TIMER!=='undefined'?VIEW_TYPE_TIMER:'timer-view')||[])leaf.view.goodtimeMode?.(mode);};
if(typeof TimerView!=='undefined'){const open=TimerView.prototype.onOpen,close=TimerView.prototype.onClose;const decorate=function(){if(this.plugin!==plugin||this.goodtimePanel)return;const el=this.contentEl,old=Array.from(el.childNodes),nav=el.createDiv();nav.style.cssText='display:flex;gap:8px;margin-bottom:12px';el.prepend(nav);const taskControls=el.createDiv();let taskDropdown;const refreshTasks=async()=>{if(!taskDropdown)return;const select=taskDropdown.selectEl,path=selectedTaskPath;select.empty();taskDropdown.addOption('','Choose task in note (optional)');const file=vault.getAbstractFileByPath(path);if(file instanceof O.TFile){const txt=await vault.read(file);if(path!==selectedTaskPath)return;for(const line of txt.split(/\r?\n/)){const m=line.match(/^\s*[-*+]\s+\[[^\]]\]\s+(.+)/);if(m)taskDropdown.addOption(m[1].trim(),m[1].trim());}}taskDropdown.setValue(selectedTaskName);const row=select.closest('.setting-item');if(row)row.style.display=select.options.length>1?'':'none';};new O.Setting(taskControls).setName('Session task note').setDesc('Optional override; otherwise tracked task, then default task note.').addButton(b=>b.setButtonText('Clear').onClick(()=>{selectedTaskPath='';selectedTaskName='';this.goodtimeTaskInput.value='';refreshTasks();}));suggest(new O.Setting(taskControls).setName('Session label'),config.defaultLabel,v=>{config.defaultLabel=v;run(save);},()=>['',...Object.keys(config.labels),...new Set(Object.values(index).map(r=>r.label).filter(Boolean))]);new O.Setting(taskControls).setName('Session tag').addText(t=>t.setValue(config.defaultTag).onChange(v=>{config.defaultTag=v;run(save);}));const taskSetting=new O.Setting(taskControls);suggest(taskSetting,selectedTaskPath,v=>{selectedTaskPath=v;selectedTaskName='';refreshTasks();},()=>['',...vault.getMarkdownFiles().map(f=>f.path)]);this.goodtimeTaskInput=taskSetting.controlEl.querySelector('input');new O.Setting(taskControls).setName('Task in selected note').addDropdown(d=>{taskDropdown=d;d.onChange(v=>selectedTaskName=v);});refreshTasks().catch(console.warn);const normal=el.createDiv(),flowEl=el.createDiv();for(const child of old)normal.appendChild(child);this.goodtimeNormal=normal;normal.style.setProperty('--pomodoro-timer-color',config.accent);normal.style.fontFamily=config.timerFont;const a=nav.createEl('button',{text:'Pomodoro'}),b=nav.createEl('button',{text:'Flow'});a.onclick=()=>selectMode('pomodoro');b.onclick=()=>selectMode('flow');this.goodtimePanel=mountFlow(flowEl);this.goodtimeMode=mode=>{normal.hidden=mode==='flow';normal.style.display=mode==='flow'?'none':'';flowEl.hidden=mode!=='flow';flowEl.style.display=mode==='flow'?'':'none';a.classList.toggle('mod-cta',mode!=='flow');b.classList.toggle('mod-cta',mode==='flow');};this.goodtimeMode(config.timerMode);};TimerView.prototype.onOpen=async function(){await open.call(this);decorate.call(this);};for(const leaf of plugin.app.workspace?.getLeavesOfType(VIEW_TYPE_TIMER)||[])if(leaf.view.component)decorate.call(leaf.view);TimerView.prototype.onClose=async function(){flowPanels.delete(this.goodtimePanel);this.goodtimePanel=null;this.goodtimeMode=null;this.goodtimeNormal=null;await close.call(this);};plugin.register?.(()=>{TimerView.prototype.onOpen=open;TimerView.prototype.onClose=close;});}
const showFlow=async()=>{selectMode('flow');if(!plugin.app.workspace)return;const existing=plugin.app.workspace.getLeavesOfType(VIEW_TYPE_TIMER)[0];if(existing)await plugin.app.workspace.revealLeaf(existing);else await plugin.activateView();};flowStatus.onclick=showFlow;paintFlow();plugin.registerInterval(window.setInterval(()=>{if(flow.mode!=='idle'&&!flowSuspended){const before=flow.budget;flow=advanceFlow(flow,Date.now());if(flow.mode==='rest'&&before>0&&flow.budget===0){new O.Notice('Flow: rest budget exhausted');if(plugin.getSettings().notificationSound)try{timer?.playAudio();}catch(e){console.warn(e);}}paintFlow();}},250));for(const [id,name,cb] of [['flow-open','Open Flow Timer',showFlow],['flow-start','Flow: Start / resume',()=>flowSwitch('work')],['flow-pause','Flow: Pause / rest',()=>flowSwitch('rest')],['flow-finish','Flow: Finish',()=>flowSwitch('idle')]])plugin.addCommand({id,name,callback:cb});
plugin.addCommand({id:'goodtime-last-log',name:'Open last saved session log',callback:()=>{const file=vault.getAbstractFileByPath(lastPath);if(lastPath&&file instanceof O.TFile)plugin.app.workspace.getLeaf(false).openFile(file);else new O.Notice('No session has been saved since plugin startup.');}});
plugin.addCommand({id:'goodtime-compact',name:'Goodtime: Compact existing imported log spacing',callback:()=>{const modal=new O.Modal(plugin.app);modal.contentEl.createEl('p',{text:'Remove blank lines only between adjacent Goodtime-marked records throughout the vault? Back up notes first.'});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText('Compact').onClick(()=>{modal.close();run(async()=>{let count=0;for(const f of vault.getMarkdownFiles()){const old=await vault.read(f);if(compactLog(old)!==old){await vault.process(f,compactLog);count++;}}new O.Notice('Compacted '+count+' notes');});})).addButton(b=>b.setButtonText('Cancel').onClick(()=>modal.close()));modal.open();}});
const dashboardType='goodtime-focus-dashboard';class Dashboard extends O.ItemView{getViewType(){return dashboardType;}getDisplayText(){return 'Focus dashboard';}getIcon(){return 'bar-chart-3';}async onOpen(){await drawDashboard(this);}}plugin.registerView(dashboardType,leaf=>new Dashboard(leaf));const drawDashboard=async dashboard=>{const rows=await collect(),el=dashboard.contentEl;el.empty();el.style.overflow='auto';el.createEl('h2',{text:'Focus dashboard'});let period='week',source='all',offset=0;const controls=el.createDiv(),body=el.createDiv();const draw=()=>{body.empty();body.style.cssText=`display:grid;gap:${config.compactUI?'5':'12'}px`;const now=O.moment(),weekStart=d=>d.clone().startOf('day').subtract((d.day()-Number(config.weekStart)+7)%7,'days'),start=(period==='week'?weekStart(now):now.clone().startOf('day')).subtract(offset,period==='week'?'weeks':'days'),end=start.clone().add(1,period==='week'?'week':'day');const available=rows.filter(r=>!r.is_archived&&(source==='all'||(r.source||'Unknown (older marker)')===source));const current=available.filter(r=>Date.parse(r.end)>=start.valueOf()&&Date.parse(r.end)<end.valueOf()),t=analytics(current),previous=analytics(available.filter(r=>Date.parse(r.end)>=start.clone().subtract(1,period==='week'?'week':'day').valueOf()&&Date.parse(r.end)<start.valueOf()));body.createEl('h3',{text:period==='week'?start.format('MMM D')+' – '+end.clone().subtract(1,'day').format('MMM D, YYYY'):start.format('dddd, MMM D, YYYY')});const mins=n=>(n<0?'-':'')+humanDuration(Math.abs(n)),grid=body.createDiv();grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px';for(const [name,value] of [[config.workName,mins(t.focus)],[config.restName,mins(t.rest)],['Work sessions',String(t.workCount)],['Focus vs prior period',(t.focus-previous.focus>=0?'+':'')+mins(t.focus-previous.focus)],['Interruption time (minutes)',String(t.interruptions)],['Goodtime interruption minutes / focus hour',t.knownFocus?(t.knownInterruptions*60/t.knownFocus).toFixed(2):'N/A']]){const c=grid.createDiv();c.style.cssText='padding:10px;border:1px solid var(--background-modifier-border);border-radius:8px';c.createEl('small',{text:name});c.createEl('h3',{text:value});}body.createEl('small',{text:'Interruption rate uses imported Goodtime focus time; native sessions do not track interruptions. Sessions are attributed to their local end date.'});const bars=(title,entries)=>{body.createEl('h3',{text:title});if(!entries.length)body.createEl('p',{text:'No sessions'});const max=Math.max(1,...entries.map(x=>x[1].focus+x[1].rest));for(const [label,v] of entries){body.createEl('div',{text:`${label} — ${mins(v.focus)} focus · ${mins(v.rest)} rest · ${v.count} work sessions · ${v.interruptions} interruption minutes`});const track=body.createDiv();track.style.cssText='height:10px;display:flex;background:var(--background-modifier-border);border-radius:4px;overflow:hidden';for(const [k,color] of [['focus',config.accent],['rest',config.restColor]]){const bar=track.createDiv();bar.style.width=(v[k]/max*100)+'%';bar.style.backgroundColor=color;}}};bars('Daily activity',Array.from({length:period==='week'?7:1},(_,i)=>{const d=start.clone().add(i,'day').format('YYYY-MM-DD');return [d,t.days.get(d)||{focus:0,rest:0,count:0,interruptions:0}];}));bars('Per task / label',[...t.tasks].sort((a,b)=>b[1].focus-a[1].focus));bars('By source',[...t.sources]);body.createEl('h3',{text:'Focus heatmap · last 26 weeks'});const all=analytics(available),heat=body.createDiv();heat.style.cssText='display:grid;grid-template-rows:repeat(7,12px);grid-auto-flow:column;grid-auto-columns:12px;gap:3px;overflow-x:auto;padding-bottom:5px';const first=weekStart(now).subtract(25,'weeks');for(let i=0;i<182;i++){const day=first.clone().add(i,'days'),v=all.days.get(day.format('YYYY-MM-DD'))?.focus||0,cell=heat.createDiv();cell.style.cssText='border-radius:2px;background:var(--background-modifier-border)';if(v){cell.style.backgroundColor=config.accent;cell.style.opacity=String(Math.min(1,.25+v/240));}cell.title=day.format('YYYY-MM-DD')+': '+mins(v);cell.setAttribute('aria-label',cell.title);}body.createEl('small',{text:'Rows follow the configured first day of week; darker cells indicate more focus (up to 4 hours).'});body.createEl('h3',{text:'Combined session history'});const table=body.createEl('table');table.style.width='100%';const header=table.createEl('tr');for(const x of ['Ended','Type','Duration','Task / label','Source'])header.createEl('th',{text:x});for(const r of current.slice().reverse().slice(0,250)){const tr=table.createEl('tr');for(const x of [O.moment(r.end).format(config.timeFormat),r.is_break?config.restName:config.workName,humanDuration(r.duration),r.label||'—',r.source||'Unknown'])tr.createEl('td',{text:x});}if(current.length>250)body.createEl('p',{text:'Showing latest 250 sessions; totals include all.'});};new O.Setting(controls).setName('Period').addDropdown(d=>d.addOption('day','Daily').addOption('week','Weekly').setValue(period).onChange(v=>{period=v;offset=0;draw();})).addButton(b=>b.setButtonText('Previous').onClick(()=>{offset++;draw();})).addButton(b=>b.setButtonText('Next').onClick(()=>{offset=Math.max(0,offset-1);draw();}));new O.Setting(controls).addButton(b=>b.setButtonText('Refresh').onClick(()=>run(()=>drawDashboard(dashboard))));new O.Setting(controls).setName('Source').addDropdown(d=>{d.addOption('all','All sources');for(const src of new Set(rows.map(r=>r.source||'Unknown (older marker)')))d.addOption(src,src);d.setValue(source).onChange(v=>{source=v;draw();});});draw();};plugin.addCommand({id:'goodtime-statistics',name:'Pomodoro: Open focus statistics',callback:()=>run(async()=>{let leaf=plugin.app.workspace.getLeavesOfType(dashboardType)[0];if(!leaf){leaf=plugin.app.workspace.getLeaf('tab');await leaf.setViewState({type:dashboardType,active:true});}else await drawDashboard(leaf.view);await plugin.app.workspace.revealLeaf(leaf);})});
plugin.addCommand({id:'goodtime-migrate-refs',name:'Goodtime: Migrate long comments to compact references',callback:()=>{const modal=new O.Modal(plugin.app);modal.contentEl.createEl('p',{text:'Back up your vault. This creates a JSON backup of affected notes and replaces old session comments with compact references.'});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText('Migrate').onClick(()=>{modal.close();run(async()=>{const changes=[];for(const f of vault.getMarkdownFiles()){const old=await vault.read(f);let next=old;for(const m of old.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g)){const row=normalize(decode(m[2]));if(!row.source)row.source=old.slice(old.lastIndexOf('\n',m.index)+1,m.index).includes('(source:: Goodtime)')?'Goodtime':'Unknown (older marker)';if(key(row)!==m[1])throw Error('Invalid marker in '+f.path);const ref=await remember(row);next=next.replace(m[0],ref);}if(next!==old){next=next.split('\n').map(line=>line.includes('(gt-id:: ')?line.replace(/\(duration::\s*([\d.]+)m\)/,(_,n)=>'(duration:: '+humanDuration(Number(n))+')'):line).join('\n');changes.push({f,old,next:compactLog(next)});}}if(changes.length)await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-migration-'+Date.now()+'.json'),JSON.stringify(changes.map(x=>({path:x.f.path,content:x.old}))));for(const x of changes)await vault.process(x.f,current=>{if(current!==x.old)throw Error('Note changed during migration: '+x.f.path);return x.next;});event('Migration',changes.length+' notes');new O.Notice('Migrated '+changes.length+' notes');});}));modal.open();}});
console.info('Goodtime Bridge v0.4 reconstructed loaded');event('Startup','0.4 reconstructed');this.registerInterval(window.setInterval(()=>{if(config.auto)scan();},60000));this.registerInterval(window.setInterval(()=>{if(flow.mode!=='idle'&&!flowSuspended)run(saveFlow);},5000));this.registerInterval(window.setInterval(()=>run(()=>vault.adapter.write(debugPath,JSON.stringify(debug))),15000));};
})();
