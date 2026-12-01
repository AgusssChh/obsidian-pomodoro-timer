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






/* Goodtime Bridge v0.8.0 — release candidate; modular compatibility build */
;(() => {
const O = typeof PomodoroTimerPlugin === 'undefined' ? null : require('obsidian');
// BEGIN MODULE heading-policy.js
// HeadingPolicy: pure Markdown section routing. No Obsidian dependencies.
const HeadingPolicy=(()=>{
  const levels={0:'No heading',1:'H1',2:'H2',3:'H3',4:'H4',5:'H5',6:'H6'};
  const level=value=>Number.isInteger(Number(value))&&Number(value)>=0&&Number(value)<=6?Number(value):0;
  const name=value=>String(value??'').replace(/[\r\n]+/g,' ').replace(/^\s*#{1,6}\s+/,'').replace(/\s+#+\s*$/,'').trim();
  const target=(heading,depth)=>{const n=name(heading),d=level(depth);return n&&d?{name:n,level:d}:null;};
  const upgrade=(config,old={})=>{for(const key of ['daily','task'])if(!Object.prototype.hasOwnProperty.call(old,key+'HeadingLevel'))config[key+'HeadingLevel']=old[key+'Section']?'2':'0';};
  const route=(settings,config,file,task)=>{
    if(settings.logFocused&&task?.path===file.path){
      if(task.goodtimeHeading===null)return null;
      if(task.goodtimeHeading&&typeof task.goodtimeHeading==='object')return target(task.goodtimeHeading.name,task.goodtimeHeading.level);
      return target(config.taskHeading,config.taskHeadingLevel);
    }
    const kind={DAILY:'daily',WEEKLY:'weekly',FILE:'file'}[settings.logFile];
    return kind?target(config[kind+'Heading'],config[kind+'HeadingLevel']):null;
  };
  const scan=lines=>{const headings=[],ignored=new Set();let fence=null,front=lines[0]?.replace(/^\uFEFF/,'').trim()==='---',comment=false;
    for(let i=0;i<lines.length;i++){
      const s=lines[i];if(front){ignored.add(i);if(i>0&&/^(---|\.\.\.)\s*$/.test(s))front=false;continue;}
      if(comment){ignored.add(i);if(s.includes('-->'))comment=false;continue;}
      if(fence){ignored.add(i);const m=s.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);if(m&&m[1][0]===fence[0]&&m[1].length>=fence.length)fence=null;continue;}
      const m=s.match(/^ {0,3}(`{3,}|~{3,})/);if(m){ignored.add(i);fence=m[1];continue;}
      if(/^\s*<!--/.test(s)){ignored.add(i);if(!s.includes('-->'))comment=true;continue;}
      const h=s.match(/^ {0,3}(#{1,6})[ \t]+(.+?)\s*$/);if(h){headings.push({index:i,level:h[1].length,name:name(h[2])});continue;}
      // Setext H1/H2 headings are also returned by Obsidian's metadata cache.
      const underline=s.match(/^ {0,3}(=+|-+)[ \t]*$/),prior=lines[i-1];if(underline&&i>0&&!ignored.has(i-1)&&prior?.trim()&&!/^\s*(?:#{1,6}\s|[-*+]\s|\d+\.\s|[>|`~]|<!--)/.test(prior)&&!/^ {4,}|^\t/.test(prior)&&!headings.some(x=>x.index===i-1))headings.push({index:i-1,level:underline[1][0]==='='?1:2,name:prior.trim()});
    }
    if(fence||front||comment)throw Error('Log destination contains an unclosed code fence, frontmatter or comment');
    return {headings,ignored};
  };
  const insert=(old,line,section=null,table={})=>{
    const nl=old.includes('\r\n')?'\r\n':'\n',text=String(line??'').trim();if(!text)return old;
    const lines=old?old.split(/\r?\n/):[],{headings,ignored}=scan(lines);let start=-1,end=lines.length;
    if(typeof section==='string')section=target(section,2); // compatible helper API
    if(section){const hits=headings.filter(h=>h.name===section.name&&h.level===section.level);
      if(hits.length>1)throw Error('Multiple identical headings: '+section.name+' (H'+section.level+'). Choose a unique heading.');
      if(hits.length){start=hits[0].index;end=headings.find(h=>h.index>start)?.index??lines.length;}
      else{while(lines.length&&!lines.at(-1).trim())lines.pop();if(lines.length)lines.push('');start=lines.length;lines.push('#'.repeat(section.level)+' '+section.name);end=lines.length;}
    }
    while(end>start+1&&!lines[end-1].trim())end--;
    const isTable=table.header&&/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(text);
    const additions=text.split(/\r?\n/);
    if(isTable){let i=end-1;while(i>start&&/^\|.*\|\s*$/.test(lines[i])&&!ignored.has(i))i--;const own=lines[i+1]===table.header&&lines[i+2]===table.separator;
      if(!own){if(end>start+1&&lines[end-1]?.trim())additions.unshift('');additions.splice(additions[0]===''?1:0,0,table.header,table.separator);}
    }else if(end>start+1&&/^\|.*\|\s*$/.test(lines[end-1]))additions.unshift('');
    // Keep a blank line before a following heading, but no extra gaps between records.
    if(end<lines.length&&lines[end]?.trim())additions.push('');
    lines.splice(end,0,...additions);if(lines.at(-1)!=='')lines.push('');return lines.join(nl);
  };
  const relocate=(old,from,to,isSession,table={},removeEmpty=false)=>{
    if(from&&to&&from.name===to.name&&from.level===to.level)return {text:old,count:0};
    const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{headings,ignored}=scan(lines);
    let start=-1,end=lines.length,headingEnd=-1;
    if(from){const hits=headings.filter(h=>h.level===from.level&&h.name===from.name);if(hits.length>1)throw Error('Ambiguous source heading: '+from.name);if(!hits.length)return {text:old,count:0};start=hits[0].index;headingEnd=start+(/^ {0,3}#{1,6}\s/.test(lines[start])?1:2);end=headings.find(h=>h.index>start)?.index??lines.length;}
    const remove=new Set(),moved=[];
    for(let i=from?headingEnd:0;i<end;i++)if(!ignored.has(i)&&isSession(lines[i])){remove.add(i);moved.push(lines[i]);}
    if(!moved.length)return {text:old,count:0};
    // Remove only exact generated table header + separator if every contiguous row moved.
    if(table.header&&table.separator)for(let i=0;i<lines.length-2;i++)if(!ignored.has(i)&&lines[i]===table.header&&lines[i+1]===table.separator){let j=i+2;while(j<lines.length&&!ignored.has(j)&&/^\|.*\|\s*$/.test(lines[j]))j++;if(j>i+2&&Array.from({length:j-i-2},(_,k)=>i+2+k).every(k=>remove.has(k))){remove.add(i);remove.add(i+1);}}
    // Do not remove a heading that owns child sections, even if its direct content is empty.
    if(from&&removeEmpty&&lines.slice(headingEnd,end).every((l,j)=>!l.trim()||remove.has(headingEnd+j))){const following=headings.find(h=>h.index>start);if(!following||following.level<=from.level){for(let i=start;i<end;i++)remove.add(i);}}
    let text=lines.filter((_,i)=>!remove.has(i)).join(nl);for(const row of moved)text=insert(text,row,to,table);
    return {text,count:moved.length};
  };
  return {levels,level,name,target,upgrade,route,scan,insert,relocate};
})();
// END MODULE heading-policy.js

// BEGIN MODULE task-service.js
// Task identity, Markdown counter edits, and selection service. Inspired by the
// Tasks and multi-selection behavior of rupel190 and Barrel-Titor (MIT).
const TaskPolicy=(()=>{
  const id=value=>String(value??'').trim().replace(/^\^/,'').match(/^[A-Za-z0-9-]+$/)?.[0]||'';
  const anchors=line=>Array.from(String(line).matchAll(/(?:^|[ \t])\^([A-Za-z0-9-]+)(?=[ \t]|$)|\^(gt-task-[A-Za-z0-9-]+)(?=[ \t]|$)/g)).map(m=>({id:m[1]||m[2],start:m.index,end:m.index+m[0].length})).filter(m=>!String(line).slice(0,m.start).match(/\[\[[^\]]*$/));
  const block=line=>{const list=anchors(line);return list.length===1?list[0].id:'';};
  const canonical=line=>{const list=anchors(line);if(list.length>1)throw Error('Multiple block IDs on this task. Keep the historical IDs until you resolve the duplicate manually.');if(!list.length)return line;const a=list[0];return (line.slice(0,a.start).trimEnd()+' '+line.slice(a.end).trimStart()).trimEnd()+' ^'+a.id;};
  const isTask=line=>/^[\s>]*(?:[-+*]|\d+[.)])\s+\[[^\]\r\n]\](?:\s|$)/.test(line);
  const key=t=>JSON.stringify([t.path,id(t.blockLink||t.taskBlock)||'line:'+t.line]);
  const summary=t=>({path:String(t.path||''),block:id(t.blockLink||t.taskBlock||t.blockId||t.block),name:String(t.description||t.name||'')});
  const normalized=list=>Array.isArray(list)?list.filter(t=>t&&typeof t==='object'&&t.path&&id(t.block||t.blockLink||t.taskBlock)).map(t=>({path:String(t.path),block:id(t.block||t.blockLink||t.taskBlock),name:String(t.name||t.description||'')})).slice(0,100):[];
  const find=(lines,task,ignored=new Set())=>{
    const b=id(task.blockLink||task.taskBlock||task.block);let hits=[];
    if(b){const occurrences=lines.filter((line,i)=>!ignored.has(i)&&anchors(line).some(x=>x.id===b));if(occurrences.length>1)throw Error('Task block ID is ambiguous in its note.');hits=lines.flatMap((line,i)=>!ignored.has(i)&&isTask(line)&&anchors(line).some(x=>x.id===b)?[i]:[]);}
    else{const txt=String(task.text||'').replace(/\r$/,'');if(!txt)throw Error('Task source is unavailable. Re-select it in the file.');hits=lines.flatMap((line,i)=>!ignored.has(i)&&isTask(line)&&line===txt?[i]:[]);}
    if(hits.length!==1)throw Error(hits.length?'Task reference is ambiguous; select a uniquely identified task.':'Task changed or moved; select it again.');return hits[0];
  };
  const ensure=(old,task,makeId)=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=find(lines,task,ignored);lines[i]=canonical(lines[i]);let b=block(lines[i]);
    if(!b){const used=new Set(lines.flatMap(line=>anchors(line).map(x=>x.id)));for(let attempt=0;attempt<30;attempt++){const next=id(makeId());if(next&&!used.has(next)){b=next;break;}}if(!b)throw Error('Could not allocate a unique task block ID');lines[i]=lines[i].replace(/[ \t]+$/,'')+' ^'+b;}
    return {text:lines.join(nl),task:{...task,line:i,text:lines[i],blockLink:' ^'+b}};
  };
  const increment=line=>{
    if(!isTask(line))throw Error('Not a checklist task');line=canonical(line);
    // Retain indentation, spacing, status, task metadata and Obsidian block ID.
    const field=/(\[|\()\s*🍅::\s*(\d*)\s*(?:\/\s*(\d+))?\s*(\]|\))/u;
    if(field.test(line))return line.replace(field,(_,open,actual,expected,close)=>open+'🍅:: '+(Number(actual||0)+1)+(expected!==undefined?'/'+expected:'')+close);
    const start=line.match(/^[\s>]*(?:[-+*]|\d+[.)])\s+\[[^\]\r\n]\]\s*/)?.[0].length||0;
    const body=line.slice(start);const metadata=body.search(/(?:^|[ \t])(?:[➕📅📆🗓✅❌🔁🛫⏳⌛🔺⏫🔼🔽⏬⏰🆔⛔]|[[(](?:due|scheduled|start|created|completion|done|cancelled|priority|repeat|recurrence|id|dependsOn)::|\^[A-Za-z0-9-]+[ \t]*$)/u);
    const pos=metadata<0?line.trimEnd().length:start+metadata;
    return line.slice(0,pos).trimEnd()+' [🍅:: 1]'+(pos<line.length?( /^\s/.test(line.slice(pos))?'':' ')+line.slice(pos):'');
  };
  const addReference=(old,task,ref,incrementCount=false)=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=find(lines,task,ignored),token=ref.token;if(!/^[a-f0-9]{32}$/.test(token))throw Error('Invalid session reference token');const marker='<!-- gt-task-session:'+token+' -->';const prefix=lines[i].match(/^([ \t>]*)(?:[-+*]|\d+[.)])\s+/)?.[1]||'';const sub=prefix+'  ';let end=i+1;while(end<lines.length&&(lines[end].startsWith(sub)||!lines[end].trim()))end++;if(lines.slice(i+1,end).some(l=>l.endsWith(marker)))return old;lines[i]=incrementCount?increment(lines[i]):canonical(lines[i]);lines.splice(i+1,0,sub+'- '+ref.text+' '+marker);return lines.join(nl);};
  const filter=(tasks,status,query)=>tasks.filter(t=>{const s=String(t.status??' ');const done=Boolean(t.checked)&&![' ','/','-','>','!','?'].includes(s);return (status==='all'||status==='todo'&&!done||status==='completed'&&done||status==='progress'&&s==='/')&&String(t.name||t.description||t.text||'').toLowerCase().includes(query.toLowerCase());});
  return {id,block,anchors,canonical,isTask,key,summary,normalized,find,ensure,increment,addReference,filter};
})();
const createTaskService=(plugin,O)=>{
  const tracker=plugin.tracker,vault=plugin.app.vault,workspace=plugin.app.workspace;let selected=[],listeners=new Set(),busy=Promise.resolve(),noteMode="follow";
  const emit=()=>{for(const fn of listeners)fn();};
  const setPrimary=t=>{tracker.store.update(state=>({...state,task:t}));};
  const pin=(file,on=true)=>{noteMode=on?"pinned":"follow";tracker.store.update(state=>({...state,file:file||state.file,pinned:on}));};
  const chooseNote=file=>serial(async()=>{selected=[];noteMode=file?"pinned":"none";tracker.store.update(state=>({...state,file:file||undefined,pinned:true,task:undefined}));emit();});
  const commit=()=>{setPrimary(selected[0]);emit();};
  const serial=fn=>{const p=busy.then(fn);busy=p.catch(()=>{});return p;};
  const choose=(task,role='primary')=>serial(async()=>{const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile)||file.extension!=='md')throw Error('Task note unavailable');let result;
    await vault.process(file,text=>{result=TaskPolicy.ensure(text,task,()=> 'gt-task-'+Math.random().toString(36).slice(2,10));return result.text;});
    const t=result.task,k=TaskPolicy.key(t);selected=selected.filter(x=>TaskPolicy.key(x)!==k);if(role!=='primary'&&selected.length>=101)throw Error('Choose at most 100 secondary tasks');if(role==='primary'||!selected.length)selected.unshift(t);else selected.push(t);commit();return t;});
  const remove=t=>serial(async()=>{selected=selected.filter(x=>TaskPolicy.key(x)!==TaskPolicy.key(t));commit();});
  const clear=()=>serial(async()=>{selected=[];commit();});
  const promote=t=>serial(async()=>{const k=TaskPolicy.key(t),match=selected.find(x=>TaskPolicy.key(x)===k);if(match){selected=[match,...selected.filter(x=>TaskPolicy.key(x)!==k)];commit();}});
  const tasksFor=async file=>{if(!(file instanceof O.TFile)||file.extension!=='md')return [];const text=await vault.cachedRead(file),cache=plugin.app.metadataCache.getFileCache(file);return resolveTasks(plugin.getSettings().taskFormat,file,text,cache).map(t=>{const ids=TaskPolicy.anchors(t.text);return ids.length===1?{...t,blockLink:" ^"+ids[0].id}:t;});};
  const chooseProgress=async()=>{if(selected.length||noteMode==='none')return false;const file=tracker.file||workspace.getActiveFile();if(!(file instanceof O.TFile))return false;const list=(await tasksFor(file)).filter(t=>t.status==='/');if(!list.length)return false;await choose(list[0],'primary');for(const t of list.slice(1,101))await choose(t,'secondary');return true;};
  const increment=async task=>{const block=TaskPolicy.id(task?.blockLink||task?.blockId||task?.taskBlock);if(!block||!plugin.getSettings().enableTaskTracking)return false;const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))return false;
    await vault.process(file,old=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),{ignored}=HeadingPolicy.scan(lines),i=TaskPolicy.find(lines,{blockLink:block},ignored);lines[i]=TaskPolicy.increment(lines[i]);return lines.join(nl);});return true;};
  const addSessionReference=async(task,ref,count=false)=>{const block=TaskPolicy.id(task.blockLink||task.blockId||task.block||task.taskBlock);if(!block)return false;const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))throw Error('Associated task note missing: '+task.path);await vault.process(file,old=>TaskPolicy.addReference(old,{blockLink:block},ref,count));return true;};
  // The legacy tracker follows the current file and may clear its task. Keep
  // the explicit selection stable across file switches; avoid recursive updates.
  let syncing=false;const un=tracker.subscribe(state=>{if(syncing)return;const primary=selected[0];if(primary&&(!state.task||TaskPolicy.key(state.task)!==TaskPolicy.key(primary))){syncing=true;setPrimary(primary);syncing=false;}emit();});
  plugin.register(()=>{un();listeners.clear();});
  const refreshFile=async file=>{if(!selected.some(t=>t.path===file.path))return;const items=await tasksFor(file);let changed=false;selected=selected.map(t=>{if(t.path!==file.path)return t;const fresh=items.find(x=>TaskPolicy.id(x.blockLink)===TaskPolicy.id(t.blockLink));if(!fresh)return t;changed=changed||fresh.text!==t.text||fresh.line!==t.line;return {...fresh,name:t.name!==t.description?t.name:fresh.name};});if(changed)commit();};
  plugin.registerEvent(plugin.app.metadataCache.on('changed',file=>{if(file.extension==='md')refreshFile(file).catch(console.warn);}));
  const open=async task=>{const file=vault.getAbstractFileByPath(task.path);if(!(file instanceof O.TFile))throw Error('Task note no longer exists');const b=TaskPolicy.id(task.blockLink);if(b)await workspace.openLinkText(file.path.replace(/\.md$/i,'')+'#^'+b,'',false);else await workspace.getLeaf(false).openFile(file,{eState:{line:task.line}});};
  const fromEditor=async(editor,view)=>{const file=view?.file||workspace.getActiveFile();if(!file)throw Error('Open a Markdown note first');const line=editor.getCursor().line,raw=editor.getLine(line);if(!TaskPolicy.isTask(raw))throw Error('Place the cursor on a checklist task');const list=await tasksFor(file),known=list.find(t=>t.line===line&&t.text.replace(/\r$/,'')===raw);if(known)return known;
    const c=extractTaskComponents(raw);if(!c)throw Error('Unsupported task syntax');const d=DESERIALIZERS[plugin.getSettings().taskFormat].deserialize(c.body);return {path:file.path,fileName:file.name,line,text:raw,blockLink:c.blockLink,status:c.status,checked:c.status==='x'||c.status==='X',name:d.description,description:d.description,actual:0,expected:0};};
  const fromLink=async value=>{const s=String(value).trim().replace(/^\[\[/,'').replace(/\]\]$/,'').split('|')[0],m=s.match(/^(.*?)#\^([A-Za-z0-9-]+)$/);if(!m)throw Error('Use [[Note#^block-id]]');const current=workspace.getActiveFile(),file=m[1]?plugin.app.metadataCache.getFirstLinkpathDest(m[1],current?.path||''):current;if(!(file instanceof O.TFile))throw Error('Linked task note not found');const list=await tasksFor(file),hits=list.filter(t=>TaskPolicy.id(t.blockLink)===m[2]);if(hits.length!==1)throw Error('Link does not identify one checklist task');return hits[0];};
  const restore=snapshot=>serial(async()=>{if(!snapshot||selected.length)return false;const first=TaskPolicy.summary(snapshot),refs=[first,...TaskPolicy.normalized(snapshot.goodtimeSecondary)].filter(r=>r.path&&r.block),restored=[];for(const r of refs){const file=vault.getAbstractFileByPath(r.path);if(!(file instanceof O.TFile))continue;const list=await tasksFor(file),matches=list.filter(t=>TaskPolicy.id(t.blockLink)===r.block);if(matches.length===1)restored.push(matches[0]);}if(!restored.length||TaskPolicy.key(restored[0])!==JSON.stringify([first.path,first.block]))return false;selected=restored;commit();return true;});
  return {get selected(){return selected.slice();},get noteMode(){return noteMode;},chooseNote,chooseProgress,choose,remove,promote,clear,pin,tasksFor,increment,addSessionReference,open,fromEditor,fromLink,restore,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn);}};
};
// END MODULE task-service.js

// BEGIN MODULE task-panel.js
// Shared task panel; view-local UI state and cleanup, no timer accounting.
const createTaskPanel=(host,service,plugin,O,options)=>{
  host.classList.add('gt07-task-panel');let disposed=false,filter='all',query='',items=[],lastFile='',generation=0,renderComponent=null;
  const bar=host.createDiv({cls:'gt07-task-header'});const fileBtn=bar.createEl('button',{cls:'gt07-task-file',attr:{type:'button','aria-label':'Open current task list note'}}),pin=bar.createEl('button',{cls:'gt06-icon',attr:{type:'button','aria-label':'Pin task list note'}});O.setIcon(pin,'pin');
  const active=host.createDiv({cls:'gt07-selected'});host.createEl('h4',{text:'FILE'});const filters=host.createDiv({cls:'gt07-task-filters'});const filterButtons=new Map();for(const [id,label] of [['all','All'],['todo','Todo'],['completed','Completed'],['progress','In progress']]){const b=filters.createEl('button',{text:label,attr:{type:'button'}});filterButtons.set(id,b);b.onclick=()=>{filter=id;paint();};}
  const input=host.createEl('input',{cls:'gt07-task-search',attr:{type:'search',placeholder:'Search tasks…','aria-label':'Search file tasks'}});input.oninput=()=>{query=input.value;paint();};const list=host.createDiv({cls:'gt07-file-tasks'});
  const button=(parent,icon,tip,fn)=>{const b=parent.createEl('button',{cls:'gt06-icon',attr:{type:'button','aria-label':tip,'data-gt-tip':tip}});O.setIcon(b,icon);b.onclick=()=>{Promise.resolve().then(fn).catch(e=>options.error(e));};return b;};
  button(bar,'search','Search vault notes',()=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h3',{text:'Choose task note'});const input=m.contentEl.createEl('input',{attr:{type:'search',placeholder:'Search notes by name or path'}}),results=m.contentEl.createDiv();const draw=()=>{results.empty();const q=input.value.toLowerCase().trim().split(/\s+/);for(const f of plugin.app.vault.getMarkdownFiles().filter(f=>q.every(k=>f.path.toLowerCase().includes(k))).sort((a,b)=>a.path.localeCompare(b.path)).slice(0,100)){const btn=results.createEl('button',{text:f.path,cls:'gt071-note-choice'});btn.onclick=()=>{service.chooseNote(f).then(()=>{m.close();schedule(true);}).catch(options.error);};}};input.oninput=draw;draw();m.open();});
  button(bar,'x','Clear note and selected tasks',()=>service.chooseNote(null));
  const markdown=(t,container,component)=>{const text=String(t.name||t.description||t.text||'Untitled task');container.classList.add('gt07-task-markdown');container.setText(text);try{const render=O.MarkdownRenderer?.render;const renderOld=O.MarkdownRenderer?.renderMarkdown;if(render||renderOld){container.empty();const result=render?render(plugin.app,text,container,t.path,component):renderOld(text,container,t.path,component);Promise.resolve(result).catch(()=>{if(container.isConnected)container.setText(text);});}}catch{container.setText(text);}};
  const paint=()=>{if(disposed)return;renderComponent?.unload();renderComponent=new O.Component();renderComponent.load();active.empty();list.empty();const selected=service.selected;active.createEl('h4',{text:'TASK'});
    if(!selected.length)active.createEl('small',{text:'No explicit task. The current note is used when enabled.'});
    for(const [i,t] of selected.entries()){const row=active.createDiv({cls:'gt07-task-row'});const body=row.createDiv({cls:'gt07-task-body'});body.createEl('small',{text:i===0?'Primary · '+v06NoteName(t.path):'Secondary · '+v06NoteName(t.path)});markdown(t,body.createDiv(),renderComponent);if(i)button(row,'star','Make primary',()=>service.promote(t));button(row,'external-link','Open source task',()=>service.open(t));button(row,'x','Remove selection',()=>service.remove(t));}
    if(selected.length){const row=active.createDiv({cls:'gt07-task-heading'});row.createEl('label',{text:'Task log section'});const sel=row.createEl('select',{attr:{'aria-label':'Task log heading'}});const current=options.getHeading(selected[0].path);sel.createEl('option',{text:'Use logging settings',attr:{value:'default'}});sel.createEl('option',{text:'No heading',attr:{value:'none'}});const f=plugin.app.vault.getAbstractFileByPath(selected[0].path);const headers=f?plugin.app.metadataCache.getFileCache(f)?.headings||[]:[];const counts=new Map();for(const h of headers){const token=JSON.stringify([h.level,h.heading]);counts.set(token,(counts.get(token)||0)+1);}for(const h of headers){const token=JSON.stringify([h.level,h.heading]);if(counts.get(token)!==1)continue;sel.createEl('option',{text:'H'+h.level+' · '+h.heading,attr:{value:token}});}const value=current===undefined?'default':current===null?'none':JSON.stringify([current.level,current.name]);if(!Array.from(sel.options).some(x=>x.value===value)){sel.createEl('option',{text:'Saved heading (will be created if missing)',attr:{value}});}sel.value=value;sel.onchange=()=>{const raw=sel.value;options.setHeading(selected[0].path,raw==='default'?undefined:raw==='none'?null:{level:JSON.parse(raw)[0],name:JSON.parse(raw)[1]});};if(options.moveHeading)button(row,'arrow-right-left','Move historical logs',()=>options.moveHeading(selected[0].path));}
    for(const [id,b] of filterButtons)b.classList.toggle('mod-cta',filter===id);
    const file=service.noteMode==='none'?null:plugin.tracker.file;fileBtn.setText(file?v06NoteName(file.path):'No Markdown note');fileBtn.title=file?.path||'';fileBtn.disabled=!file;pin.classList.toggle('is-active',!!plugin.tracker.pinned);pin.setAttribute('aria-pressed',String(!!plugin.tracker.pinned));pin.setAttribute('data-gt-tip',plugin.tracker.pinned?'Unpin file list':'Pin file list');pin.setAttribute('aria-label',plugin.tracker.pinned?'Unpin file list':'Pin file list');
    const filtered=TaskPolicy.filter(items,filter,query);if(!filtered.length)list.createEl('small',{text:'No matching tasks'});
    for(const t of filtered.slice(0,250)){const row=list.createDiv({cls:'gt07-task-row'});const body=row.createDiv({cls:'gt07-task-body'});markdown(t,body.createDiv(),renderComponent);if(plugin.getSettings().showTaskProgress&&Number.isFinite(t.actual)){body.createEl('small',{text:'🍅 '+t.actual+(t.expected>0?'/'+t.expected:'')});}const match=selected.findIndex(x=>TaskPolicy.key(x)===TaskPolicy.key(t)||(!TaskPolicy.id(t.blockLink)&&x.path===t.path&&x.line===t.line));if(match<0){button(row,'play','Select as primary',()=>service.choose(t,'primary'));button(row,'plus','Add secondary task',()=>service.choose(t,'secondary'));}else{const badge=row.createEl('small',{text:match===0?'Primary':'Secondary'});badge.classList.add('gt07-task-role');if(match>0)button(row,'star','Make primary',()=>service.promote(selected[match]));button(row,'x','Remove selection',()=>service.remove(selected[match]));}button(row,'external-link','Open task',()=>service.open(t));}
    if(filtered.length>250)list.createEl('small',{text:'Showing 250 tasks. Use search to narrow the list.'});
  };
  const refresh=async(force=false)=>{const file=service.noteMode==='none'?null:plugin.tracker.file,path=file?.path||'',token=++generation;try{if(force||path!==lastFile){const fresh=await service.tasksFor(file);if(disposed||token!==generation)return;items=fresh;lastFile=path;}if(!disposed&&token===generation)paint();}catch(e){if(!disposed&&token===generation)options.error(e);}};
  // Coalesce bursty metadata/store changes; preserve search and filter inputs.
  let timeout;const schedule=(force=false)=>{clearTimeout(timeout);timeout=setTimeout(()=>refresh(force),50);};const unsub=service.subscribe(()=>schedule(true));const meta=plugin.app.metadataCache.on('changed',file=>{if(file.path===plugin.tracker.file?.path||service.selected.some(t=>t.path===file.path))schedule(true);});
  fileBtn.onclick=()=>{const f=plugin.tracker.file;if(f)Promise.resolve(plugin.app.workspace.getLeaf(false).openFile(f)).catch(options.error);};pin.onclick=()=>{const pinned=!plugin.tracker.pinned;service.pin(pinned?plugin.tracker.file:plugin.app.workspace.getActiveFile(),pinned);schedule(true);};
  refresh(true);return {refresh:()=>schedule(true),dispose(){disposed=true;generation++;clearTimeout(timeout);unsub();plugin.app.metadataCache.offref(meta);renderComponent?.unload();}};
};
// END MODULE task-panel.js

// BEGIN MODULE reminders.js
// Notification delivery is separate from audio and session-file creation.
const createReminders=(plugin,O)=>{
  const entries=new Map(),token=ctx=>ctx.startTime==null?'':String(ctx.mode)+':'+String(ctx.startTime);
  const open=file=>{if(!file)return;const ws=plugin.app.workspace,active=ws.getActiveViewOfType?.(O.MarkdownView)?.leaf,recent=ws.getMostRecentLeaf?.(),leaf=active||(recent?.view?.getViewType?.()==='markdown'?recent:null)||ws.getLeaf(false);return Promise.resolve(leaf.openFile(file)).catch(console.warn);};
  const linkedNotice=(text,action,ms=7000)=>{if(typeof document==='undefined'||!document.createDocumentFragment)return new O.Notice(text,ms);const fragment=document.createDocumentFragment(),span=document.createElement('span');span.textContent=text;span.style.cursor='pointer';span.addEventListener('click',action);fragment.appendChild(span);return new O.Notice(fragment,ms);};
  const notify=(state,text)=>{const entry={file:null,clicked:false};const k=token(state);if(k){entries.set(k,entry);if(entries.size>40)entries.delete(entries.keys().next().value);}const click=()=>{if(entry.file)open(entry.file);else entry.clicked=true;};
    if(plugin.getSettings().useSystemNotification)try{const N=require('electron').remote.Notification,n=new N({title:'Pomodoro Timer',body:text,silent:true});n.on('click',()=>{click();n.close();});n.show();return;}catch(e){console.warn('System notification unavailable',e);}
    linkedNotice(text,click);
  };
  const saved=(ctx,file)=>{const e=entries.get(token(ctx));if(e){e.file=file;if(e.clicked)open(file);}linkedNotice('Pomodoro saved: '+file.path,()=>open(file));};
  return {notify,saved,open};
};
// END MODULE reminders.js

// BEGIN MODULE native-phase-policy.js
// Pure checkpoint and phase-switch rules. Timer persistence and vault writes live
// in the bridge controller, so pending phases have stable timestamps for retries.
const NativePhasePolicy=(()=>{
  const valid=s=>s&&['WORK','BREAK'].includes(s.mode)&&s.inSession&&Number.isFinite(s.elapsed)&&s.elapsed>=0&&Number.isFinite(s.count)&&s.count>0&&Number.isFinite(s.startTime);
  const stash=(state,task,checkpoint,savedAt)=>({state:{mode:state.mode,elapsed:state.elapsed,count:state.count,duration:state.duration,startTime:state.startTime,inSession:true,running:false},task:task?{...task,goodtimeFrozen:true}:null,checkpoint:checkpoint?{...checkpoint}:null,savedAt});
  const validPending=p=>p&&valid(p.state)&&Number.isFinite(p.savedAt)&&p.savedAt>=p.state.startTime;
  const resume=(current,p)=>({...current,...p.state,running:false});
  const nextMode=s=>s.breakLen===0?'WORK':s.mode==='WORK'?'BREAK':'WORK';
  const fresh=(s,mode)=>({...s,mode,duration:mode==='WORK'?s.workLen:s.breakLen,count:(mode==='WORK'?s.workLen:s.breakLen)*60000,inSession:false,running:false,startTime:null,elapsed:0});
  const remaining=p=>{if(!validPending(p))return null;const {state,checkpoint,savedAt}=p,c=checkpoint?.start===state.startTime?checkpoint:null,ms=Math.max(0,state.elapsed-(c?.elapsed||0));if(ms<1000)return null;return {mode:state.mode,startTime:state.startTime,task:p.task||{},elapsed:ms,count:ms,duration:ms/60000,goodtimeCountPrimary:!c,goodtimeSegment:{duration:ms/60000,begin:savedAt-ms,end:savedAt}};};
  return {valid,stash,validPending,resume,nextMode,fresh,remaining};
})();
// END MODULE native-phase-policy.js

// BreakCyclePolicy: pure completion transition. It is deliberately called from
// Timer.endSession rather than UI handlers so auto-start, manual completion and
// timer recovery all use the same short/long-break cycle and never double-count.
const DashboardColumnsPolicy=(()=>{
 const DEFAULT=['ended','type','duration','task','source','actions'];
 const ALL=['ended','type','duration','task','taskPath','taskBlock','sessionRef','label','tag','source','comment','interruptions','secondary','actions'];
 const normalize=value=>Array.isArray(value)?[...new Set(value.filter(k=>ALL.includes(k)))]:DEFAULT.slice();
 const toggle=(value,key,enabled)=>{const out=normalize(value).filter(k=>k!==key);if(enabled&&ALL.includes(key))out.push(key);return out;};
 const reorder=(value,from,to)=>{const out=normalize(value),a=out.indexOf(from),b=out.indexOf(to);if(a<0||b<0||a===b)return out;out.splice(a,1);out.splice(b,0,from);return out;};
 return {DEFAULT,ALL,normalize,toggle,reorder};
})();
const BreakCyclePolicy=(()=>{
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(n))?Number(n):min));
 const complete=(state,settings)=>{
  const progress=clamp(settings.progress||0,0,20),every=Math.floor(clamp(settings.every||4,1,20));
  const short=clamp(settings.short,0,1440),long=clamp(settings.long||15,1,1440),work=clamp(state.workLen||25,1,1440);
  if(state.mode==='WORK'){
   const nextProgress=progress+1,makeLong=nextProgress>=every;
   if(makeLong)return {progress:0,state:{...state,mode:'BREAK',breakLen:long,duration:long,count:long*60000,goodtimeLongBreak:true}};
   if(short===0)return {progress:nextProgress,state:{...state,mode:'WORK',breakLen:0,duration:work,count:work*60000,goodtimeLongBreak:false}};
   return {progress:nextProgress,state:{...state,mode:'BREAK',breakLen:short,duration:short,count:short*60000,goodtimeLongBreak:false}};
  }
  const reset=!!state.goodtimeLongBreak||Number(state.duration)===long;
  return {progress:reset?0:progress,state:{...state,mode:'WORK',breakLen:short,duration:work,count:work*60000,goodtimeLongBreak:false}};
 };
 return {complete};
})();

// v0.6 pure helpers. Included inside the existing bridge IIFE.
const v06NoteName = path => String(path || '').replace(/\\/g,'/').split('/').pop().replace(/\.md$/i,'');
const v06Block = value => String(value || '').trim().match(/^\^?([A-Za-z0-9-]+)$/)?.[1] || '';
const v06TaskKey = r => JSON.stringify(r.taskPath ? ['note',r.taskPath,v06Block(r.taskBlock)] : ['label',r.label || 'Uncategorized']);
const v06TaskCaption = (k,rows=[]) => {
  let parts; try { parts=JSON.parse(k); } catch {return String(k);}
  if(parts[0]!=='note')return parts[1] || 'Uncategorized';
  const r=rows.find(x=>v06TaskKey(x)===k), name=v06NoteName(parts[1]);
  const task=r?.taskName && r.taskName!==name && r.taskName!==r.taskPath && r.taskName!==r.taskPath?.replace(/\.md$/i,'')?r.taskName:'';
  return name+(parts[2]?' · '+(task||'^'+parts[2]):'');
};
const v06Time = (ms, overtime=false) => {
  let n=Math.floor(Math.abs(Number.isFinite(ms)?ms:0)/1000);
  return (overtime?'+':'')+[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':');
};
const v06ClockModel = (mode,native,flow,suspended,c) => {
  const isFlow=mode==='flow', rest=isFlow?flow.mode==='rest':native?.mode==='BREAK';
  const shared=isFlow||c.sharedAppearance, color=rest?(shared?c.restColor:c.pomoRestColor):(shared?c.accent:c.pomoAccent);
  const count=Math.max(0,Number(native?.count)||0), elapsed=Math.max(0,Number(native?.elapsed)||0), remaining=count-elapsed;
  const time=isFlow?(rest?flow.budget:flow.work):Math.abs(remaining);
  return {rest,color,time:v06Time(time,!isFlow&&remaining<0),
    state:isFlow?(suspended?'Recovered · paused':flow.mode==='idle'?'Idle':'Running'):(native?.running?'Running':native?.inSession?'Paused':'Idle'),
    title:rest?c.restName:c.workName, secondary:isFlow?v06Time(rest?flow.work:flow.budget):'',
    secondaryLabel:rest?c.workName:(c.restName+' available'), used:v06Time(flow.rest),
    ring:(shared?c.flowFace:c.pomoFace)==='ring', font:shared?c.timerFont:c.pomoFont, size:shared?c.timerSize:c.pomoSize,
    fraction:isFlow?1:count?Math.max(0,Math.min(1,remaining/count)):0};
};
// Exclusions only affect future imports. Never erase or recycle session aliases.
const v06Excluded = (r, exclusions) => {
  if(Object.prototype.hasOwnProperty.call(exclusions,key(r)))return true;
  const candidates=Object.values(exclusions).map(x=>x.session).filter(Boolean).filter(p=>goodtimeSource(p)&&goodtimeSource(r)&&(coarse(p)||coarse(r))&&bucketKey(p)===bucketKey(r)&&sameSessionFields(p,r));
  return candidates.length===1;
};
const v06DeleteLine = (line,index,lookup,parseDate) => {
  // Only complete recognized list records or our own table rows; never checklist tasks or examples.
  if(/^\s*[-*+]\s+\[[ xX-]\]/.test(line))return null;
  if(!/^\s*[-*+]\s+/.test(line)&&!/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(line))return null;
  const refs=lineRef(line), markers=Array.from(line.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g));
  if(refs.length+markers.length>1)return null;
  if(refs.length===1){
    const m=refs[0]; if(!/^(?:\s*\|)?\s*$/.test(line.slice(m.index+m[0].length)))return null;
    const r=index[lookup.get(refToken(m))];return r||null;
  }
  if(markers.length===1){const m=markers[0];if(line.slice(m.index+m[0].length).trim())return null;try{const r=normalize(decode(m[2]));return key(r)===m[1]?r:null;}catch{return null;}}
  return legacyFromLine(line,parseDate);
};
const v06DeletionPlan = (files,selected,index,parseDate) => {
  const lookup=aliases(index), changes=[];
  for(const {path,old} of files){
    const nl=old.includes('\r\n')?'\r\n':'\n', lines=noteLines(old), remove=new Set(), removed=[];
    for(const [i,{line,skip}] of lines.entries()){
      const r=skip?null:v06DeleteLine(line,index,lookup,parseDate);
      if(r&&selected.has(key(r))){remove.add(i);removed.push({key:key(r),line});}
    }
    if(!removed.length)continue;
    // Remove only an exact generated table header when every one of its contiguous rows is selected.
    for(let i=0;i<lines.length-2;i++)if(!lines[i].skip&&!lines[i+1].skip&&lines[i].line===tableHeader&&lines[i+1].line===tableSeparator){
      let j=i+2;while(j<lines.length&&!lines[j].skip&&/^\|.*\|\s*$/.test(lines[j].line))j++;
      if(j>i+2&&Array.from({length:j-i-2},(_,k)=>i+2+k).every(k=>remove.has(k))){remove.add(i);remove.add(i+1);}
    }
    const out=lines.filter((_,i)=>!remove.has(i)).map(x=>x.line);
    changes.push({path,old,next:out.join(nl),removed});
  }
  return changes;
};
const v06BackupFolder = (folder,inbox) => {
  const clean=x=>String(x||'').replace(/\\/g,'/').replace(/^\/+|\/+$/g,'');
  const path=clean(folder), incoming=clean(inbox);
  if(!path||path.split('/').some(p=>!p||p==='.'||p==='..'||p.startsWith('.'))||/[<>:"|?*\x00-\x1f]/.test(path))throw Error('Choose a normal vault-relative backup folder');
  if(incoming&&(path===incoming||path.startsWith(incoming+'/')||incoming.startsWith(path+'/')))throw Error('Backup and import inbox folders must be separate');
  return path;
};
const v06InsertToken = (text,start,end,field) => {
  if(!/^[a-z_]+$/.test(field))throw Error('Invalid placeholder');
  const token='{{'+field+'}}';return {text:text.slice(0,start)+token+text.slice(end),caret:start+token.length};
};
const v06ChartKeys = metric => metric==='both'?['focus','rest']:metric==='rest'?['rest']:['focus'];
const v06ChartValue = (v,metric) => v06ChartKeys(metric).reduce((a,k)=>a+Math.max(0,Number(v[k])||0),0);
const csv = text => {
  const rows=[]; let row=[], field='', quoted=false;
  for(let i=0;i<text.length;i++){const c=text[i]; if(quoted){if(c==='"'&&text[i+1]==='"'){field+='"';i++;}else if(c==='"')quoted=false;else field+=c;}else if(c==='"'&&!field)quoted=true;else if(c===','){row.push(field);field='';}else if(c==='\n'){row.push(field.replace(/\r$/,''));rows.push(row);row=[];field='';}else field+=c;}
  if(quoted)throw Error('Unclosed CSV quote'); if(field||row.length){row.push(field.replace(/\r$/,''));rows.push(row);} const head=rows.shift()||[];
  return rows.filter(r=>r.some(Boolean)).map(r=>{if(r.length!==head.length)throw Error('CSV column count mismatch');return Object.fromEntries(head.map((h,i)=>[h.trim(),r[i]]));});
};
const bool=v=>{if(v==null||v===''||v===false||v===0||v==='0'||v==='false')return false;if(v===true||v===1||v==='1'||v==='true')return true;throw Error('Invalid boolean');};
const normalize=r=>{const raw=r.end??r.timestamp; const end=typeof raw==='number'|| /^\d{10,13}$/.test(String(raw)) ? Number(raw)*(Number(raw)<1e12?1000:1): Date.parse(raw); const duration=Number(r.duration); if(!Number.isFinite(end)||!Number.isFinite(duration)||duration<=0||duration>10080)throw Error('Invalid end or duration (minutes)'); const interruptions=Number(r.interruptions??0); if(!Number.isInteger(interruptions)||interruptions<0)throw Error('Invalid interruptions');return {end:new Date(end).toISOString(),duration,label:String(r.label??r.labelName??'').trim().normalize('NFC'),notes:String(r.notes??r.comment??''),interruptions,is_break:bool(r.is_break??r.isBreak),is_archived:bool(r.is_archived??r.isArchived??r.archived),...(r.source?{source:String(r.source)}:{}),...(r.taskPath?{taskPath:String(r.taskPath)}:{}),...(r.taskBlock?{taskBlock:String(r.taskBlock)}:{}),...(r.tag?{tag:String(r.tag)}:{}),...(r.taskName?{taskName:String(r.taskName)}:{}),...(TaskPolicy.normalized(r.secondaryTasks).length?{secondaryTasks:TaskPolicy.normalized(r.secondaryTasks)}:{}),...(["minute","second","millisecond"].includes(r.end_precision)?{end_precision:r.end_precision}:{})};};
const key=r=>Array.from(new TextEncoder().encode(JSON.stringify([r.end,r.duration,r.label,r.is_break])),b=>b.toString(16).padStart(2,'0')).join('');
const humanDuration=n=>{let sec=Math.round(n*60),h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),ss=sec%60;return [h?h+'h':'',m?m+'m':'',ss?ss+'s':''].filter(Boolean).join(' ')||'0s';};
const refId=async r=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(key(r))))).map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);
const refPattern=/\(gt-id:: ([a-f0-9]{32})\)|\^gt-([a-f0-9]{8,32})\b|`gt:([a-f0-9]{8,32})`/g;
const refToken=m=>m[1]||m[2]||m[3];
const aliases=index=>{const map=new Map();for(const [id,r] of Object.entries(index)){map.set(id,id);if(r._gtAlias){if(map.has(r._gtAlias)&&map.get(r._gtAlias)!==id)throw Error('Duplicate session alias '+r._gtAlias);map.set(r._gtAlias,id);}}return map;};
const shortAlias=(id,index)=>{if(index[id]?._gtAlias)return index[id]._gtAlias;const used=aliases(index);for(let n=8;n<=32;n+=2){const a=id.slice(0,n);if(!used.has(a)||used.get(a)===id)return a;}throw Error('Could not allocate session alias');};
const formatRef=(id,table=false)=>table?'`gt:'+id+'`':'^gt-'+id;
const lineRef=line=>Array.from(line.matchAll(refPattern)).filter(m=>/^(?:[ \t]*\|)?[ \t]*$/.test(line.slice(m.index+m[0].length))&&!/^\s*(?:[-+*]|\d+[.)])\s+\[[^\]]\]/.test(line));
const cleanValue=v=>String(v??'').replace(/[\r\n]+/g,' ').replace(/\^gt-[a-f0-9]{8,32}\b|`gt:[a-f0-9]{8,32}`|\(gt-id:: [a-f0-9]{32}\)/g,'').replace(/[<>|`]/g,' ').trim();
const tableHeader='| Date / time | Type | Duration | Label | Ref |';
const tableSeparator='| --- | --- | --- | --- | --- |';
const layoutTables=old=>{const nl=old.includes('\r\n')?'\r\n':'\n',out=[];let inTable=false,fence=null;for(const line of old.split(/\r?\n/)){const f=line.match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;out.push(line);inTable=false;continue;}if(fence){out.push(line);continue;}if(line===tableHeader){inTable=true;out.push(line);continue;}if(line===tableSeparator&&inTable){out.push(line);continue;}if(/^\|.*`gt:[a-f0-9]{8,32}`\s*\|\s*$/.test(line)){if(!inTable){if(out.length&&out[out.length-1].trim())out.push('');out.push(tableHeader,tableSeparator);}out.push(line);inTable=true;continue;}inTable=false;out.push(line);}return out.join(nl);};
// CalendarPolicy isolates logical-day calculations. It uses local calendar arithmetic
// rather than subtracting 24 hours, because daylight-saving days are not always 24h.
const CalendarPolicy=(()=>{
 const dayStartMinutes=value=>{const m=String(value||'00:00').match(/^([01]\d|2[0-3]):([0-5]\d)$/);return m?Number(m[1])*60+Number(m[2]):0;};
 const logicalDate=(value,c)=>{const d=new Date(value);if(!Number.isFinite(d.getTime()))return new Date(NaN);if(d.getHours()*60+d.getMinutes()<dayStartMinutes(c?.dayStartTime))d.setDate(d.getDate()-1);return d;};
 const logicalMoment=(value,c)=>O.moment(logicalDate(value,c));
 return {dayStartMinutes,logicalDate,logicalMoment};
})();
const {dayStartMinutes,logicalDate,logicalMoment}=CalendarPolicy;
// Only clean the task-name field. Never run these filters over the rendered session.
// Keep each filter opt-in so a user's {{tag}}, {{icon}} and plugin 🍅 counter remain independent.
const cleanTaskName=(value,c)=>{let t=String(value??'').replace(/[\r\n]+/g,' ');const f=c||{};
 if(f.cleanMarkdownLinks)t=t.replace(/!?\[([^\]\n]*)\]\((?:\\.|[^)\n])*\)/g,'$1');
 if(f.cleanWikiLinks)t=t.replace(/!?\[\[([^\]\n]+)\]\]/g,(_,x)=>x.split('|').pop());
 if(f.cleanDataview)t=t.replace(/\[([^\[\]\n]+?)::[^\]\n]*\]|\(([^()\n]+?)::[^)\n]*\)/g,(m,a,b)=>String(a||b).trim()==='🍅'?m:'');
 if(f.cleanTasksEmoji)t=t.replace(/(?:📅|⏳|🛫|➕|✅|❌|📆)\uFE0F?\s*\d{4}-\d{2}-\d{2}/gu,'').replace(/(?:🔺|⏫|🔼|🔽|⏬)\uFE0F?/gu,'').replace(/(?:🆔|⛔)\uFE0F?\s*[\w-]+(?:\s*,\s*[\w-]+)*/gu,'').replace(/🔁\uFE0F?\s*[^\n]*?(?=\s*(?:📅|⏳|🛫|➕|✅|❌|🔺|⏫|🔼|🔽|⏬|🆔|⛔)|$)/gu,'');
 if(f.cleanTaskTags)t=t.replace(/(^|\s)#[\p{L}\p{N}_/-]+/gu,'$1');
 if(f.cleanTaskBlockId!==false)t=t.replace(/(?:^|\s)\^[A-Za-z0-9-]+\s*$/,'').replace(/\^gt-task-[\w-]+/g,'');return t.replace(/\s+/g,' ').trim();};
const TaskNamePolicy={clean:cleanTaskName};
// task_link/task_time_link are intentionally separate from task_name: users choose their exact template position.
const taskBackLink=(r,caption)=>{const path=String(r.taskPath||'').replace(/\.md$/i,''),block=v06Block(r.taskBlock);if(!path||/[\[\]|#\r\n]/.test(path))return '';return '[['+path+(block?'#^'+block:'')+'|'+String(caption||v06NoteName(path)).replace(/[\[\]|\r\n]/g,' ')+']]';};
const formatLine=(r,format,c,ref,datefmt)=>{const end=Date.parse(r.end),begin=end-r.duration*60000,icon=r.is_break?'☕':'🍅',type=r.is_break?c.restName:c.workName,label=cleanValue(r.label),tag=cleanValue(r.tag).replace(/^#+/,'').replace(/[^\p{L}\p{N}_/-]+/gu,'-'),duration=humanDuration(r.duration),f={type,icon,duration,duration_seconds:String(r.duration*60),begin:datefmt(begin,c.timeOnlyFormat),end:datefmt(end,c.timeOnlyFormat),date:datefmt(logicalDate(end,c),'YYYY-MM-DD'),label,tag:tag?'#'+tag:'',task:cleanValue(v06NoteName(r.taskPath)||r.taskName),task_name:cleanTaskName(r.taskName,c),task_link:taskBackLink(r,cleanTaskName(r.taskName,c)||v06NoteName(r.taskPath)),task_time_link:taskBackLink(r,datefmt(end,c.timeFormat)),task_block:v06Block(r.taskBlock),source:cleanValue(r.source),interruptions:humanDuration(r.interruptions),notes:cleanValue(r.notes),comment:cleanValue(r.notes),secondary_tasks:cleanValue(TaskPolicy.normalized(r.secondaryTasks).map(t=>t.name||v06NoteName(t.path)).join(', '))};let line;
 if(format==='table')return `| ${f.date} ${f.begin}–${f.end} | ${type} | ${duration} | ${label||'—'}${c.showLogComment&&f.notes?' · '+f.notes:''}${c.showLogTask&&f.task&&f.task!==label?' · '+f.task:''}${tag?' #'+tag:''}${c.showTaskBlockLink&&f.task_block?' · ^'+f.task_block:''} | ${ref} |`;
 if(format==='verbose')line=`- ${icon} (pomodoro::${r.is_break?'BREAK':'WORK'}) (duration:: ${duration}) (begin:: ${datefmt(begin,c.timeFormat)}) - (end:: ${datefmt(end,c.timeFormat)}) (label:: ${label}) (source:: ${f.source}) (interruptions:: ${r.interruptions})${f.notes?' (notes:: '+f.notes+')':''}`;
 else if(format==='simple')line=`- ${icon} ${label||type} — ${duration}`;
 else if(format==='minimal')line=`- ${f.end} · ${duration} · ${label||type}`;
 else if(format==='custom'){const template=String(c.logTemplate||'- {{icon}} {{label}} · {{duration}} | {{begin}}–{{end}}');if(/[\r\n]/.test(template))throw Error('Use a single-line custom template');line=template.replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!Object.prototype.hasOwnProperty.call(f,k))throw Error('Unknown template field '+k);return f[k];});if(lineRef(line).length)throw Error('Session references are appended automatically');if(!/^\s*[-*+]\s/.test(line))line='- '+line;}
 else line=`- ${icon} ${f.begin}–${f.end} · ${duration} · ${label||type}`;
 return line+(c.showLogComment&&f.notes&& !['verbose','custom'].includes(format)?' · '+f.notes:'')+(c.showLogTask&&f.task&&f.task!==label&&format!=='custom'?(format==='verbose'?' (task:: '+f.task.replace(/[()]/g,'')+')':' · '+f.task):'')+(tag&&!(format==='custom'&&String(c.logTemplate).includes('{{tag}}'))?' #'+tag:'')+(c.showTaskBlockLink&&f.task_block&&format!=='custom'?' · `^'+f.task_block+'`':'')+' '+ref;};
const marker=r=>'<!-- goodtime:v1:'+key(r)+':'+Array.from(new TextEncoder().encode(JSON.stringify(r)),b=>b.toString(16).padStart(2,'0')).join('')+' -->';
const decode=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(s.match(/../g),x=>parseInt(x,16))));
const parse=(text,unit='minutes',offset='local')=>{text=text.replace(/^\uFEFF/,'').trim();const raw=/^[\[{]/.test(text)?JSON.parse(text):csv(text);const rows=Array.isArray(raw)?raw:raw.sessions;if(!Array.isArray(rows))throw Error('Expected session array');const actualUnit=raw.duration_unit||unit;if(!['minutes','seconds','milliseconds'].includes(actualUnit))throw Error('Unsupported duration unit');if(offset!=='local'&&!/^[+-](?:0\d|1[0-4]):[0-5]\d$/.test(offset))throw Error('Use local or a UTC offset such as -03:00');return rows.map((r,i)=>{try{let end=r.end??r.timestamp;const naive=typeof end==='string'&&/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(?::\d\d(?:\.\d+)?)?$/.test(end);const minute=naive&&end.length===16;if(naive&&offset!=='local')end=end.replace(' ','T')+offset;const label=r.label??r.labelName??'';return normalize({...r,end,label:label==='PRODUCTIVITY_DEFAULT_LABEL'?'':label,duration:Number(r.duration)/(actualUnit==='seconds'?60:actualUnit==='milliseconds'?60000:1),end_precision:r.end_precision||(minute?'minute':undefined)});}catch(e){throw Error(`Row ${i+1}: ${e.message}`);}});};
const coarse=r=>r.end_precision==='minute'||(!r.end_precision&&(!r.source||r.source==='Goodtime'||r.source==='Unknown (older marker)')&&Date.parse(r.end)%60000===0);
const goodtimeSource=r=>!r.source||r.source==='Goodtime'||r.source==='Unknown (older marker)';
const canonLabel=r=>r.label==='PRODUCTIVITY_DEFAULT_LABEL'?'':r.label;
const sameSessionFields=(a,b)=>a.duration===b.duration&&canonLabel(a)===canonLabel(b)&&a.is_break===b.is_break;
const sameMetadata=(a,b,includeNotes=true)=>a.interruptions===b.interruptions&&(!includeNotes||a.notes===b.notes)&&a.is_archived===b.is_archived&&(!a.taskPath||!b.taskPath||a.taskPath===b.taskPath)&&(!a.taskBlock||!b.taskBlock||TaskPolicy.id(a.taskBlock)===TaskPolicy.id(b.taskBlock))&&(!a.secondaryTasks?.length||!b.secondaryTasks?.length||JSON.stringify(TaskPolicy.normalized(a.secondaryTasks).map(t=>[t.path,t.block]).sort())===JSON.stringify(TaskPolicy.normalized(b.secondaryTasks).map(t=>[t.path,t.block]).sort()));
const bucketKey=r=>Math.floor(Date.parse(r.end)/60000)+'|'+r.is_break;
const makeBuckets=rows=>{const buckets=new Map();for(const r of rows){const k=bucketKey(r);if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(r);}return buckets;};
const classify=(r,seen,buckets,includeNotes=true)=>{const exact=seen.get(key(r));if(exact)return {kind:sameMetadata(exact,r,includeNotes)?'duplicate':'conflict',prior:exact,reason:'Changed metadata at identical identity'};const near=(buckets.get(bucketKey(r))||[]).filter(p=>p.end===r.end||(goodtimeSource(p)&&goodtimeSource(r)&&(coarse(p)||coarse(r))));if(!near.length)return {kind:'new'};const matches=near.filter(p=>sameSessionFields(p,r));if(matches.length===1&&near.length===1){const prior=matches[0];if(!sameMetadata(prior,r,includeNotes))return {kind:'conflict',prior,reason:'Same end minute, changed metadata'};return {kind:'duplicate',prior,upgrade:coarse(prior)&&!coarse(r),reason:'Compatible minute-precision record'};}return {kind:'conflict',prior:near.length===1?near[0]:null,reason:near.length>1?'Ambiguous minute match: no automatic replacement':'Possible changed duration or label'};};
const noteLines=text=>{let fence=null;const out=[];for(const line of text.split(/\r?\n/)){const m=line.match(/^ {0,3}(`{3,}|~{3,})/);if(m){if(!fence)fence=m[1];else if(m[1][0]===fence[0]&&m[1].length>=fence.length)fence=null;out.push({line,skip:true});}else out.push({line,skip:!!fence});}return out;};
const readCached=async(vault,file,cache)=>{const stamp=file.stat?`${file.stat.mtime}:${file.stat.size}`:null;const previous=cache?.get(file.path);if(stamp!==null&&previous?.stamp===stamp)return previous.text;const text=await vault.read(file);if(cache&&stamp!==null)cache.set(file.path,{stamp,text});return text;};
const safe=s=>String(s).replace(/[\r\n]+/g,' ').replace(/[<>()[\]|`]/g,' ').trim();
const records=async(vault,index={},cache)=>{const found=new Map(),lookup=aliases(index);for(const file of vault.getMarkdownFiles()){const content=await readCached(vault,file,cache);for(const {line,skip} of noteLines(content)){if(skip)continue;for(const m of line.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g)){const r=normalize(decode(m[2]));if(key(r)!==m[1])throw Error('Invalid Goodtime marker in '+file.path);if(!r.source)r.source=line.includes('(source:: Goodtime)')?'Goodtime':'Unknown (older marker)';found.set(m[1],r);}for(const m of lineRef(line)){const r=index[lookup.get(refToken(m))];if(!r)throw Error('Missing session metadata '+refToken(m)+' in '+file.path+'; restore goodtime-session-index.json');found.set(key(r),r);}}}return found;};
const durationFromText=text=>{const t=String(text).trim();if(!/^(?:\d+(?:\.\d+)?[hms]\s*)+$/.test(t))return NaN;let n=0;for(const m of t.matchAll(/(\d+(?:\.\d+)?)([hms])/g))n+=Number(m[1])*({h:60,m:1,s:1/60}[m[2]]);return n;};
const legacyFromLine=(line,dateParser)=>{if(lineRef(line).length||line.includes('goodtime:v1:')||!/^\s*[-*+]\s/.test(line))return null;const field=k=>line.match(new RegExp('\\('+k+'::\\s*([^)]*)\\)'))?.[1]?.trim()||'';const mode=field('pomodoro'),d=durationFromText(field('duration')),end=field('end');if(!['WORK','BREAK'].includes(mode)||!Number.isFinite(d)||!end)return null;const when=dateParser(end);if(!when)return null;const interruptions=Number(field('interruptions')||0);try{return normalize({end:when,duration:d,label:field('label'),notes:field('notes'),interruptions,is_break:mode==='BREAK',source:field('source')||'Legacy Obsidian',end_precision:/\d{2}:\d{2}:\d{2}/.test(end)?'second':'minute'});}catch(e){return null;}};
const columns=['end','duration','interruptions','label','notes','is_break','is_archived'];
const exportCsv=rows=>[columns.join(','),...rows.map(r=>columns.map(c=>'"'+String(r[c]).replace(/"/g,'""')+'"').join(','))].join('\r\n');
// Keep markers on the same physical line; insert into a single named section.
const insertLog=(old,line,heading='')=>HeadingPolicy.insert(old,line,heading,{header:tableHeader,separator:tableSeparator});
const compactLog=old=>{const nl=old.includes('\r\n')?'\r\n':'\n',lines=old.split(/\r?\n/),out=[];let fence=null,previous=false,pending=[];const marked=l=>/(?:<!-- goodtime:v1:[a-f0-9]+:[a-f0-9]+ -->|\(gt-id:: [a-f0-9]{32}\)|\^gt-[a-f0-9]{8,32}|`gt:[a-f0-9]{8,32}`\s*\|)[ \t]*$/.test(l);for(const l of lines){const f=l.match(/^ {0,3}(`{3,}|~{3,})/);if(f){if(!fence)fence=f[1];else if(f[1][0]===fence[0]&&f[1].length>=fence.length)fence=null;out.push(...pending,l);pending=[];previous=false;continue;}if(previous&&!fence&&!l.trim()){pending.push(l);continue;}const m=!fence&&marked(l);if(!(previous&&m))out.push(...pending);pending=[];out.push(l);previous=m;}out.push(...pending);return out.join(nl);};
const advanceFlow=(state,now)=>{const dt=Math.max(0,now-state.at);return {...state,at:now,work:state.work+(state.mode==='work'?dt:0),rest:state.rest+(state.mode==='rest'?dt:0),budget:state.mode==='work'?state.budget+dt/state.ratio:state.mode==='rest'?Math.max(0,state.budget-dt):state.budget};};
const totals=(rows,c={})=>{const out={work:0,rest:0,count:0,interruptions:0,labels:new Map(),days:new Map()};for(const r of rows){if(r.is_break){out.rest+=r.duration;continue;}out.work+=r.duration;out.count++;out.interruptions+=r.interruptions;const label=r.label||'Uncategorized';out.labels.set(label,(out.labels.get(label)||0)+r.duration);const d=logicalDate(r.end,c),day=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');out.days.set(day,(out.days.get(day)||0)+r.duration);}return out;};
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const analytics=(rows,c={})=>{const result={focus:0,rest:0,workCount:0,interruptions:0,knownFocus:0,knownCount:0,knownInterruptions:0,tasks:new Map(),days:new Map(),sources:new Map()};const add=(map,key,r)=>{const v=map.get(key)||{focus:0,rest:0,count:0,interruptions:0};v[r.is_break?'rest':'focus']+=r.duration;if(!r.is_break){v.count++;v.interruptions+=r.interruptions;}map.set(key,v);};for(const r of rows){if(r.is_archived)continue;const source=r.source||'Unknown (older marker)';if(r.is_break)result.rest+=r.duration;else{result.focus+=r.duration;result.workCount++;result.interruptions+=r.interruptions;if(source==='Goodtime'){result.knownFocus+=r.duration;result.knownCount++;result.knownInterruptions+=r.interruptions;}}add(result.tasks,v06TaskKey(r),r);add(result.days,dayKey(logicalDate(r.end,c)),r);add(result.sources,source,r);}return result;};
if(typeof module!=='undefined'&&module.exports&&typeof PomodoroTimerPlugin==='undefined'){module.exports={dayStartMinutes,logicalDate,cleanTaskName,taskBackLink,BreakCyclePolicy,CalendarPolicy,TaskNamePolicy,DashboardColumnsPolicy,HeadingPolicy,TaskPolicy,NativePhasePolicy,createTaskService,createTaskPanel,createReminders,v06NoteName,v06Block,v06TaskKey,v06TaskCaption,v06Time,v06ClockModel,v06Excluded,v06DeleteLine,v06DeletionPlan,v06BackupFolder,v06InsertToken,v06ChartKeys,v06ChartValue,parse,key,marker,normalize,exportCsv,insertLog,compactLog,advanceFlow,totals,analytics,humanDuration,refId,records,shortAlias,aliases,formatRef,formatLine,layoutTables,classify,makeBuckets,durationFromText,legacyFromLine,noteLines,readCached};return;}
const original=PomodoroTimerPlugin.prototype.onload;
PomodoroTimerPlugin.prototype.onload=async function(){await original.call(this);const plugin=this,vault=this.app.vault;let tail=Promise.resolve();const debug=[];const event=(action,detail="")=>{debug.push({at:new Date().toISOString(),action,detail:String(detail)});if(debug.length>200)debug.shift();};const run=fn=>{tail=tail.then(fn).catch(e=>{event("Error",e.message);console.error(e);new O.Notice('Goodtime: '+e.message,10000);});return tail;};
const debugPath=O.normalizePath(plugin.manifest.dir+'/goodtime-debug.json');try{if(await vault.adapter.exists(debugPath)){const history=JSON.parse(await vault.adapter.read(debugPath));if(Array.isArray(history))debug.push(...history.slice(-200));}}catch(e){event('Debug read error',e.message);}const configPath=O.normalizePath(this.manifest.dir+'/goodtime-settings.json');
let config={dayStartTime:'00:00',shortBreakLen:Number.isFinite(Number(plugin.getSettings().breakLen))?Number(plugin.getSettings().breakLen):5,longBreakEnabled:false,longBreakLen:15,longBreakEvery:4,longBreakProgress:0,showLongBreakCounter:false,cleanMarkdownLinks:false,cleanWikiLinks:false,cleanDataview:false,cleanTasksEmoji:false,cleanTaskTags:false,cleanTaskBlockId:true,dashboardTitle:true,dashboardDateFormat:'MMM D, YYYY',flowGoal:25,flowReminder:false,hideSeconds:false,fontWeight:'600',timerIcons:'none',pomoTimerIcons:'none',pomoFontWeight:'600',timerFaceShape:'ring',pomoFaceShape:'ring',dashboardHistoryColumns:DashboardColumnsPolicy.DEFAULT.slice(),inboxFingerprints:{},autoStartBreak:!!plugin.getSettings().autostart,autoStartFocus:!!plugin.getSettings().autostart,showArchivedDashboard:false,showTaskBlockLink:false,logPrimaryRef:true,logSecondaryRefs:false,confirmCompletion:false,autoSelectProgress:false,headingPrevious:{},dailyHeadingLevel:"0",taskHeadingLevel:"0",weeklyHeadingLevel:"0",weeklyHeading:"Pomodoro sessions",fileHeadingLevel:"0",fileHeading:"Pomodoro sessions",taskHeadingOverrides:{},showLogComment:true,sessionComment:"",showTasks:true,showRestUsed:false,clockSize:232,compactClockSize:152,ringWeight:"normal",autoBackup:false,backupFolder:"Goodtime/backups",backupHours:24,backupCsv:false,lastBackup:"",showLogTask:true,tagMode:"mapped",folder:'Goodtime/inbox',auto:false,includeNotes:true,includeArchived:false,labels:{},dailyOverride:false,dailyFolder:"Daily Notes",dailyFormat:"YYYY-MM-DD",durationUnit:"minutes",dailySection:false,dailyHeading:"Goodtime sessions",taskSection:false,taskHeading:"Pomodoro sessions",flowRatio:5,defaultTaskPath:"",defaultTaskName:"",timerMode:"pomodoro",accent:"#6c9e78",restColor:"#6899c9",timerSize:42,compactUI:false,flowFace:"ring",timerFont:"inherit",workName:"Focus",restName:"Rest",weekStart:"1",timeFormat:"YYYY-MM-DD HH:mm",defaultLabel:"",defaultTag:"",logStyle:"compact",logTemplate:"- {{icon}} {{label}} · {{duration}} | {{begin}}–{{end}}",timeOnlyFormat:"HH:mm",sharedAppearance:true,pomoAccent:"#6c9e78",pomoRestColor:"#6899c9",pomoSize:42,pomoFace:"ring",pomoFont:"inherit",profiles:{},focusGoal:120,importTimezone:"local",followNote:true,dashboardPeriod:"week",dashboardChart:"bar",dashboardMetric:"both",dashboardHeatmap:true,dashboardHistory:true,dashboardTaskStats:true,dashboardHourly:false,dashboardStart:'',dashboardEnd:''};const bridgeDefaults=JSON.parse(JSON.stringify({...config,autoStartBreak:false,autoStartFocus:false}));try{if(await vault.adapter.exists(configPath)){const oldConfig=JSON.parse(await vault.adapter.read(configPath));Object.assign(config,oldConfig);HeadingPolicy.upgrade(config,oldConfig);if(!Object.prototype.hasOwnProperty.call(oldConfig,'tagMode')&&oldConfig.defaultTag)config.tagMode='manual';}}catch(e){new O.Notice("Goodtime settings could not be read: "+e.message,10000);}if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(config.dayStartTime||'')))config.dayStartTime='00:00';config.dashboardHistoryColumns=DashboardColumnsPolicy.normalize(config.dashboardHistoryColumns);config.showLongBreakCounter=!!config.showLongBreakCounter;
let saveTail=Promise.resolve();const save=()=>{const data=JSON.stringify(config,null,2);return saveTail=saveTail.catch(()=>{}).then(()=>vault.adapter.write(configPath,data));};
const indexPath=O.normalizePath(plugin.manifest.dir+'/goodtime-session-index.json');let index=Object.create(null),indexError=null;try{if(await vault.adapter.exists(indexPath)){const data=JSON.parse(await vault.adapter.read(indexPath));if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid session index');Object.assign(index,data);}}catch(e){indexError=e;event('Index error',e.message);new O.Notice('Goodtime index unavailable; restore the index before logging.');}
const persistIndex=async next=>{if(indexError)throw indexError;if(Object.keys(index).length)await vault.adapter.write(indexPath+'.bak',JSON.stringify(index,null,2));await vault.adapter.write(indexPath,JSON.stringify(next,null,2));index=Object.assign(Object.create(null),next);};
const stageRef=async(r,draft,table=false)=>{const id=await refId(r);if(draft[id]&&key(draft[id])!==key(r))throw Error('Session ID collision');const alias=shortAlias(id,draft);draft[id]={...r,_gtAlias:alias};return formatRef(alias,table);};
const remember=async(r,table=false)=>{const draft={...index},ref=await stageRef(r,draft,table),id=await refId(r);if(JSON.stringify(index[id])!==JSON.stringify(draft[id]))await persistIndex(draft);return ref;};
const styleFor=()=>config.logStyle==='original'?({SIMPLE:'simple',VERBOSE:'verbose',CUSTOM:'templater'}[plugin.getSettings().logFormat]||'verbose'):config.logStyle;
const formatRow=async(r,log,file)=>{const style=styleFor(),ref=await remember(r,style==='table');if(style==='templater'){const raw=await renderLog(log,file);const line=raw.replace(/[\r\n]+/g,' ').trim();if(lineRef(line).length){event('Format fallback','Custom template contained a reserved session reference');return formatLine(r,'compact',config,ref,(v,f)=>O.moment(v).format(f));}return line+' '+ref;}try{return formatLine(r,style,config,ref,(v,f)=>O.moment(v).format(f));}catch(e){event('Format fallback',e.message);return formatLine(r,'compact',config,ref,(v,f)=>O.moment(v).format(f));}};
const insertRow=(old,line,heading)=>insertLog(old,line,heading);
const noteCache=new Map();if(vault.on&&plugin.registerEvent)for(const e of ['modify','create','delete','rename'])plugin.registerEvent(vault.on(e,(file,oldPath)=>{noteCache.delete(file.path);if(oldPath)noteCache.delete(oldPath);}));
const readRecords=()=>{if(indexError)throw indexError;return records(vault,index,noteCache);};
const parseLegacyDate=value=>{const formats=[config.timeFormat,'YYYY-MM-DD HH:mm:ss','YYYY-MM-DD HH:mm','YYYY-MM-DD hh:mm A','YYYY-MM-DDTHH:mm:ssZ'];for(const f of new Set(formats)){const d=O.moment(value,f,true);if(d.isValid())return d.toISOString();}return null;};
const nameFor=mode=>mode==='WORK'?config.workName:config.restName;
const dailyFile=async date=>{if(!config.dailyFormat.trim())throw Error('Daily note format is empty');const raw=[config.dailyFolder.replace(/^\/+|\/+$/g,''),date.format(config.dailyFormat).replace(/\.md$/i,'')+'.md'].filter(Boolean).join('/');if(raw.split('/').some(x=>x==='..'||x==='.')||/[\\:*?<>|]/.test(raw))throw Error('Invalid daily note path');const path=O.normalizePath(raw);let file=vault.getAbstractFileByPath(path);if(file){if(!(file instanceof O.TFile))throw Error('Daily note path is a folder');return file;}const parts=path.split('/');parts.pop();let folder='';for(const part of parts){folder=folder?folder+'/'+part:part;if(!vault.getAbstractFileByPath(folder))await vault.createFolder(folder);}return await vault.create(path,'');};
// One destination resolver, shared by all session types. Never called by audio.
let nativeTask=null;
const taskService=createTaskService(plugin,O),reminders=createReminders(plugin,O);
const v06MappedTag=(label,c)=>{const value=Object.prototype.hasOwnProperty.call(c.labels||{},label)?c.labels[label]?.tag:'';return String(value|| (label?'goodtime/'+String(label).trim().replace(/[^\p{L}\p{N}_/-]+/gu,'-'):'')).trim().replace(/^#+/,'');};
const taskFor=(task={},imported=false)=>{
  let t={...task};
  if(!imported){
    const selected=plugin.tracker?.task;
    if(selected?.path&&taskService.noteMode!=='none')t={...selected};
    else if((taskService.noteMode==='pinned'||(taskService.noteMode!=='none'&&config.followNote!==false))&&plugin.tracker?.file?.path)t={...DEFAULT_TASK,path:plugin.tracker.file.path,name:v06NoteName(plugin.tracker.file.path)};
    else t={...DEFAULT_TASK};
    const mapped=Object.prototype.hasOwnProperty.call(config.labels,config.defaultLabel)?config.labels[config.defaultLabel]:null;
    if(!t.path&&taskService.noteMode!=='none'&&mapped?.path){t.path=mapped.path;t.name=mapped.name||v06NoteName(mapped.path);t.goodtimeExplicit=true;}
  }
  if(!t.path&&config.defaultTaskPath&&(imported||taskService.noteMode!=='none')){t.path=config.defaultTaskPath;t.name=config.defaultTaskName||v06NoteName(t.path);t.goodtimeExplicit=true;}
  if(t.path&&(!t.name||String(t.name).includes('/')))t.name=v06NoteName(t.path);
  if(!imported){t.goodtimeLabel=config.defaultLabel||'';t.goodtimeTag=config.tagMode==='none'?'':config.tagMode==='manual'?config.defaultTag||'':v06MappedTag(config.defaultLabel,config);
    t.goodtimeComment=String(config.sessionComment||'');t.goodtimeSecondary=taskService.selected.slice(1).map(TaskPolicy.summary);
    if(t.path&&Object.prototype.hasOwnProperty.call(config.taskHeadingOverrides||{},t.path))t.goodtimeHeading=config.taskHeadingOverrides[t.path];
  }
  return t;
};
const historical=async(mode,task,end)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==mode)return null;if(st.logFocused&&task.path){const f=vault.getAbstractFileByPath(task.path);if(f instanceof O.TFile&&f.extension==='md')return f;new O.Notice('Task note not found; using configured log destination: '+task.path);}
 if(st.logFile==='DAILY'&&config.dailyOverride)return dailyFile(logicalMoment(end,config));
 if(st.logFile==='DAILY'||st.logFile==='WEEKLY'){const d=require_main(),date=logicalMoment(end,config),daily=st.logFile==='DAILY';let f;try{f=daily?d.getDailyNote(date,d.getAllDailyNotes()):d.getWeeklyNote(date,d.getAllWeeklyNotes());}catch(e){if(!/folder/i.test(e.message))throw e;}return f||await(daily?d.createDailyNote(date):d.createWeeklyNote(date));}
 return new Logger(plugin).resolveLogFile({mode,task});};
const sectionFor=(file,task)=>HeadingPolicy.route(plugin.getSettings(),config,file,task);
const fallbackText=log=>{const f=t=>O.moment(t).format(config.timeFormat);return `- ${log.mode==='WORK'?'🍅':'🥤'} (pomodoro::${log.mode}) (duration:: ${humanDuration(log.duration)}) (begin:: ${f(log.begin)}) - (end:: ${f(log.end)})${log.comment?' (comment:: '+safe(log.comment)+')':''}`;};
const renderLog=async(log,file)=>{const format=plugin.getSettings().logFormat;if(format==='VERBOSE')return fallbackText(log);if(format==='SIMPLE')return `- ${nameFor(log.mode)} · ${humanDuration(log.duration)} · ${O.moment(log.end).format(config.timeFormat)}`;let line='';try{line=await new Logger(plugin).toText({...log,finished:true},file);}catch(e){event('Format fallback',e.message);}if(typeof line!=='string'||!line.trim()){event('Format fallback','Empty custom format; used Verbose');return fallbackText(log);}if(format==='SIMPLE')line='- '+line.trim();if(format==='VERBOSE')line=line.replace(/\(duration::\s*[\d.]+m\)/,`(duration:: ${humanDuration(log.duration)})`);return line.trim();};
const confirmTaskCompletion=async(ctx)=>{if(!config.confirmCompletion||ctx.mode!=='WORK'||!ctx.goodtimeCountPrimary||!ctx.task?.path)return ctx;return new Promise(resolve=>{const m=new O.Modal(plugin.app),task={...ctx.task};let resolved=false;const finish=(keep=true)=>{if(resolved)return;resolved=true;if(!keep){task.path='';task.name='';task.description='';task.blockLink='';task.blockId='';task.goodtimeSecondary=[];task.goodtimeHeading=undefined;}resolve({...ctx,task:{...task,goodtimeFrozen:true}});};m.contentEl.createEl('h3',{text:'Review completed focus session'});m.contentEl.createEl('p',{text:humanDuration(ctx.goodtimeSegment?.duration??ctx.elapsed/60000)+' · '+(task.description||task.name||v06NoteName(task.path))});new O.Setting(m.contentEl).setName('Comment').addText(t=>t.setValue(task.goodtimeComment||'').onChange(v=>task.goodtimeComment=String(v).slice(0,4000)));new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Save with tasks').setCta().onClick(()=>{finish(true);m.close();})).addButton(b=>b.setButtonText('Save without tasks').onClick(()=>{finish(false);m.close();}));m.onClose=()=>finish(true);m.open();});};
const taskReferences=async(r,task,file,line,count)=>{if(r.is_break||!count||!plugin.getSettings().enableTaskTracking)return;const token=await refId(r),alias=index[token]?._gtAlias,linkPath=file.path.replace(/\.md$/i,'');if(/[\[\]|#]/.test(linkPath))throw Error('Task reference destination has an unsupported link character');const link='[['+linkPath+(alias&&!line.startsWith('|')?'#^gt-'+alias:'')+'|'+O.moment(r.end).format(config.timeFormat)+']]';const refs=[];if(TaskPolicy.id(task.blockLink||task.blockId)){if(config.logPrimaryRef)refs.push({task,primary:true});else await taskService.increment(task);}if(config.logSecondaryRefs)for(const t of TaskPolicy.normalized(r.secondaryTasks))if(t.path!==task.path||t.block!==TaskPolicy.id(task.blockLink||task.blockId))refs.push({task:t,primary:false});for(const x of refs)try{await taskService.addSessionReference(x.task,{token,text:(x.primary?'🍅':'🔗')+' '+humanDuration(r.duration)+' · '+link},x.primary);}catch(e){event('Task reference skipped',e.message);new O.Notice('Session saved; task reference not changed: '+e.message,8000);}};
let lastPath=config.lastPath||'';const writtenNotice=(file,ctx)=>{lastPath=file.path;event("Saved session",file.path);config.lastPath=file.path;save().catch(e=>console.warn('Could not save last log path',e));reminders.saved(ctx,file);};
const writeNativeRaw=async(ctx)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==ctx.mode)return;const task=ctx.task?.goodtimeFrozen?ctx.task:taskFor(ctx.task),end=ctx.goodtimeSegment?.end??Date.now(),duration=ctx.goodtimeSegment?.duration??Number(ctx.elapsed)/60000;if(!Number.isFinite(duration)||duration<1/60)return;if(!ctx.goodtimeSegment&&ctx.elapsed<ctx.count)return;const file=await historical(ctx.mode,task,end);if(!file)throw Error('No log destination. Select Daily note or a log file.');const begin=ctx.goodtimeSegment?.begin??end-duration*60000;const log={mode:ctx.mode,duration,begin,end,session:ctx.duration??duration,task,finished:true,comment:task.goodtimeComment||''};const r=normalize({end,duration,notes:task.goodtimeComment||'',secondaryTasks:task.goodtimeSecondary,label:task.goodtimeLabel??(task.name||task.description||''),is_break:ctx.mode==='BREAK',source:ctx.goodtimeSegment?.source||'Obsidian',end_precision:'millisecond',taskPath:task.path||'',taskBlock:task.blockLink||task.blockId||task.id||'',tag:task.goodtimeTag||'',taskName:task.blockLink||task.blockId||task.id?(task.description||task.name||''):(v06NoteName(task.path)||task.name||task.description||'')});const existing=await readRecords();if(existing.has(key(r)))return file;const line=await formatRow(r,log,file);let didWrite=false;await vault.process(file,old=>{if(lineRef(line).some(m=>noteLines(old).some(x=>!x.skip&&lineRef(x.line).some(n=>refToken(n)===refToken(m))))||old.includes('<!-- goodtime:v1:'+key(r)+':'))return old;const next=insertRow(old,line,sectionFor(file,task));didWrite=next!==old;return next;});noteCache.delete(file.path);if(didWrite){writtenNotice(file,ctx);if(ctx.goodtimeCountPrimary&&ctx.mode==='WORK')try{await taskReferences(r,task,file,line,true);}catch(e){event('Task count skipped',e.message);new O.Notice('Session saved; task counter not changed: '+e.message);}}return file;};
const pendingPath=O.normalizePath(plugin.manifest.dir+'/goodtime-pending.json');let pending=[];try{if(await vault.adapter.exists(pendingPath)){const stored=JSON.parse(await vault.adapter.read(pendingPath));if(Array.isArray(stored))pending=stored;}}catch(e){new O.Notice('Pending log recovery file could not be read: '+e.message);}
const persistPending=()=>vault.adapter.write(pendingPath,JSON.stringify(pending,null,2));
const writeNative=async(ctx)=>{const st=plugin.getSettings();if(st.logLevel!=='ALL'&&st.logLevel!==ctx.mode)return;if(st.logFile==='NONE'&&!st.logFocused){event('Logging disabled','No destination configured');return;}const end=ctx.goodtimeSegment?.end??Date.now(),duration=ctx.goodtimeSegment?.duration??Number(ctx.elapsed)/60000;if(!Number.isFinite(duration)||duration<1/60||(!ctx.goodtimeSegment&&ctx.elapsed<ctx.count))return;const task=ctx.task?.goodtimeFrozen?ctx.task:taskFor(ctx.task);const snapshot={mode:ctx.mode,startTime:ctx.startTime,goodtimeCountPrimary:!!ctx.goodtimeCountPrimary,task:{name:task.name||task.description||'',path:task.path||'',description:task.description||'',goodtimeLabel:task.goodtimeLabel,goodtimeTag:task.goodtimeTag,goodtimeComment:task.goodtimeComment||'',goodtimeSecondary:task.goodtimeSecondary||[],goodtimeHeading:task.goodtimeHeading,blockId:task.blockLink||task.blockId||task.id,goodtimeFrozen:true},elapsed:duration*60000,count:duration*60000,duration:ctx.duration??duration,goodtimeSegment:{begin:ctx.goodtimeSegment?.begin??end-duration*60000,end,duration,source:ctx.goodtimeSegment?.source||'Obsidian'}};const id=key(normalize({end,duration,label:snapshot.task.goodtimeLabel??snapshot.task.name,is_break:ctx.mode==='BREAK'}));if(!pending.some(x=>x.id===id))pending.push({id,ctx:snapshot});try{await persistPending();}catch(e){console.warn('Could not persist pending session',e);new O.Notice('Pending log backup failed; attempting direct write.');}try{const reviewed=await confirmTaskCompletion({...ctx,goodtimeSegment:snapshot.goodtimeSegment,task:{...task,goodtimeFrozen:true}});const reviewedTask=reviewed.task;snapshot.task={...snapshot.task,path:reviewedTask.path||'',name:reviewedTask.name||'',description:reviewedTask.description||'',blockId:reviewedTask.blockLink||reviewedTask.blockId||'',goodtimeComment:reviewedTask.goodtimeComment||'',goodtimeSecondary:reviewedTask.goodtimeSecondary||[],goodtimeHeading:reviewedTask.goodtimeHeading};const pendingEntry=pending.find(x=>x.id===id);if(pendingEntry)pendingEntry.ctx=snapshot;await persistPending();const file=await writeNativeRaw(reviewed);if(file){pending=pending.filter(x=>x.id!==id);await persistPending().catch(e=>console.warn('Could not clear recovery file',e));}return file;}catch(e){throw Error('Session retained for retry: '+e.message);}};
const retryPending=()=>run(async()=>{const seen=await readRecords();let done=0;for(const item of [...pending]){try{if(seen.has(item.id)||Object.prototype.hasOwnProperty.call(exclusions,item.id)||await writeNativeRaw(item.ctx)){pending=pending.filter(x=>x.id!==item.id);done++;}}catch(e){console.warn('Retry failed',e);}}await persistPending();if(done)new O.Notice(`Recovered ${done} sessions; ${pending.length} pending.`);event('Recovery',`${done} recovered, ${pending.length} pending`);});plugin.addCommand({id:'goodtime-retry-logs',name:'Retry unsaved session logs',callback:retryPending});plugin.registerInterval(window.setInterval(()=>{if(pending.length)retryPending();},60000));if(pending.length)new O.Notice(`${pending.length} unsaved sessions. Use Retry unsaved session logs.`,10000);
const timer=plugin.timer;
// Long-break cycle is applied at the timer's single phase-completion boundary.
// This central hook is intentional: the native timer's own timeup() calls endSession().
if(timer&&typeof timer.endSession==='function'){
 const endSession=timer.endSession.bind(timer);
 timer.endSession=function(state){
  const completedMode=state.mode,wasLong=!!state.goodtimeLongBreak;
  const next=endSession(state);
  if(!config.longBreakEnabled){if(state.goodtimeLongBreak){next.goodtimeLongBreak=false;next.breakLen=Number(plugin.getSettings().breakLen)||0;}return next;}
  const cycle=BreakCyclePolicy.complete({...next,mode:completedMode,goodtimeLongBreak:wasLong},{enabled:true,progress:config.longBreakProgress,short:config.shortBreakLen??plugin.getSettings().breakLen,long:config.longBreakLen,every:config.longBreakEvery});
  Object.assign(next,cycle.state);config.longBreakProgress=cycle.progress;
  save().catch(e=>event('Long-break progress save',e.message));
  return next;
 };
}
// The original settings subscription updates durations but omits overtime mode.
if(timer&&typeof timer.setupTimer==='function'){const setup=timer.setupTimer.bind(timer);timer.setupTimer=function(){const wasLong=!!this.state.goodtimeLongBreak;const result=setup();this.update(st=>({...st,continueAfterZero:!!plugin.getSettings().continueAfterZero,...(wasLong&&config.longBreakEnabled?{breakLen:Number(config.longBreakLen)||15,duration:Number(config.longBreakLen)||15,count:(Number(config.longBreakLen)||15)*60000,goodtimeLongBreak:true}:wasLong?{goodtimeLongBreak:false}:{})}));return result;};}

// Use the original bundled sound and custom-file resource URL; surface playback errors.
if(timer&&typeof Timer!=='undefined'&&Timer.DEFAULT_NOTIFICATION_AUDIO){timer.playAudio=function(){try{let audio=Timer.DEFAULT_NOTIFICATION_AUDIO;const path=plugin.getSettings().customSound;if(path){const file=vault.getAbstractFileByPath(path);if(file instanceof O.TFile)audio=new Audio(vault.getResourcePath(file));else new O.Notice('Custom notification audio not found; using default.');}audio.currentTime=0;const playing=audio.play();playing?.catch(e=>{console.error(e);new O.Notice('Notification audio failed: '+e.message,8000);});return playing;}catch(e){console.error(e);new O.Notice('Notification audio failed: '+e.message,8000);}};}

if(timer&&typeof timer.createLogContext==='function'){const create=timer.createLogContext.bind(timer);timer.createLogContext=state=>{const ctx=create(state);ctx.task={...(nativeTask||taskFor(ctx.task)),goodtimeFrozen:true};return ctx;};}
if(timer?.logger)timer.logger.log=ctx=>{const end=Date.now(),elapsed=Number(ctx.elapsed);const snapshot={...ctx,task:{...ctx.task},...(elapsed>=ctx.count?{goodtimeSegment:{duration:elapsed/60000,begin:end-elapsed,end}}:{})};return run(()=>writeNative(snapshot));};
if(timer&&typeof timer.notify==='function')timer.notify=function(state){const text=`${state.mode==='WORK'?'🍅':'🥤'} ${nameFor(state.mode)} complete`;if(plugin.getSettings().notificationSound)try{this.playAudio();}catch(e){console.warn(e);}reminders.notify(state,text);};
if(timer&&typeof timer.processLog==='function')timer.processLog=function(ctx){const end=Date.now(),snapshot={...ctx,task:{...ctx.task},goodtimeCountPrimary:true,goodtimeSegment:{duration:ctx.elapsed/60000,begin:end-ctx.elapsed,end}};return run(()=>writeNative(snapshot));};
if(timer&&typeof timer.timeup==='function'){
 const timeup=timer.timeup.bind(timer),reset=timer.reset.bind(timer),start=timer.start.bind(timer),pause=timer.pause.bind(timer),tick=timer.tick.bind(timer);let checkpoint=null,pendingPhase=null,nativeEnd=null;const nativePath=O.normalizePath(plugin.manifest.dir+'/goodtime-native-state.json');
 try{if(await vault.adapter.exists(nativePath)){const saved=JSON.parse(await vault.adapter.read(nativePath));const st=saved.state;if(NativePhasePolicy.valid(st)){nativeTask=saved.task||null;checkpoint=saved.checkpoint||null;nativeEnd=Number.isFinite(saved.lastActiveEnd)?saved.lastActiveEnd:st.startTime+st.elapsed;timer.update(current=>NativePhasePolicy.resume(current,{state:{mode:st.mode,elapsed:st.elapsed,count:st.count,duration:st.duration,startTime:st.startTime,inSession:true}}));event('Pomodoro recovered','Paused; offline time excluded');}else if(NativePhasePolicy.validPending(saved.pendingPhase)){pendingPhase=saved.pendingPhase;const mode=['WORK','BREAK'].includes(st?.mode)?st.mode:NativePhasePolicy.nextMode({...timer.state,mode:pendingPhase.state.mode});timer.update(current=>NativePhasePolicy.fresh(current,mode));event('Pomodoro phase recovered','Other phase remains paused');}}}catch(e){event('Pomodoro recovery error',e.message);}
 const saveNativeState=()=>vault.adapter.write(nativePath,JSON.stringify({state:timer.state,task:nativeTask,checkpoint,pendingPhase,lastActiveEnd:nativeEnd}));plugin.registerInterval(window.setInterval(()=>run(saveNativeState),5000));
 const segment=(ctx,elapsed,begin,end)=>({...ctx,goodtimeSegment:{duration:elapsed/60000,begin,end}});
 const flush=()=>{const st=timer.state;if(!checkpoint||checkpoint.start!==st.startTime)return false;const remaining=st.elapsed-checkpoint.elapsed;const c=checkpoint;checkpoint=null;if(remaining>=1000){const ctx=timer.createLogContext(st);run(()=>writeNative(segment(ctx,remaining,c.end,Date.now())));}return true;};
 timer.timeup=function(){const st=this.state;if(st.continueAfterZero&&(!checkpoint||checkpoint.start!==st.startTime)){const ctx=this.createLogContext(st),end=Date.now();checkpoint={start:st.startTime,elapsed:st.elapsed,end};const saved={...segment(ctx,st.elapsed,st.startTime,end),goodtimeCountPrimary:true};run(()=>writeNative(saved));}this.update(v=>{const nextIsBreak=v.mode==='WORK'&&(config.longBreakEnabled?(Number(config.shortBreakLen)>0||Number(config.longBreakProgress||0)+1>=Math.max(1,Number(config.longBreakEvery)||4)):Number(v.breakLen)>0);return {...v,autostart:nextIsBreak?!!config.autoStartBreak:!!config.autoStartFocus};});const result=timeup();run(saveNativeState);return result;};
 const commitPending=()=>{const previous=pendingPhase;if(!previous)return false;pendingPhase=null;const segment=NativePhasePolicy.remaining(previous);if(segment)run(()=>writeNative({...segment,task:previous.task?{...previous.task,goodtimeFrozen:true}:{...DEFAULT_TASK,goodtimeFrozen:true}}));run(saveNativeState);return true;};
 timer.goodtimeHasPending=()=>Boolean(pendingPhase);
 timer.goodtimePendingTask=()=>pendingPhase?.task;
 timer.tick=function(ms){if(this.state.running&&Number(ms)>0)nativeEnd=Date.now();return tick(ms);};
 timer.goodtimeCommitPending=commitPending;
 timer.reset=function(){if(flush()){this.update(st=>({...st,elapsed:0}));}pendingPhase=null;const result=reset();this.update(v=>({...v,goodtimeLongBreak:false}));nativeTask=null;nativeEnd=null;run(saveNativeState);return result;};
 timer.toggleMode=function(cb){this.goodtimeOneShotDuration=null;const st={...this.state},next=NativePhasePolicy.nextMode(st);if(next===st.mode)return;pause();if(pendingPhase?.state.mode===next){const saved=pendingPhase;pendingPhase=null;nativeTask=saved.task;checkpoint=saved.checkpoint;nativeEnd=saved.savedAt;this.update(v=>NativePhasePolicy.resume(v,saved));}else{if(st.inSession)pendingPhase=NativePhasePolicy.stash(st,nativeTask||this.createLogContext(st).task,checkpoint,nativeEnd??Date.now());nativeTask=null;nativeEnd=null;checkpoint=null;this.update(v=>NativePhasePolicy.fresh(v,next));}if(cb)cb(this.state);run(saveNativeState);};
 let autoSelectingNative=false;
 timer.start=function(){if(config.autoSelectProgress&&!this.state.inSession&&this.state.mode==='WORK'&&!taskService.selected.length&&taskService.noteMode!=='none'&&!autoSelectingNative&&flow.mode==='idle'){autoSelectingNative=true;return taskService.chooseProgress().catch(e=>event('In-progress selection',e.message)).then(()=>{try{return this.start();}finally{autoSelectingNative=false;}});}if(flow.mode!=='idle'){new O.Notice('Finish the Flow Timer before starting Pomodoro.');return;}if(!this.state.inSession){commitPending();nativeTask=null;nativeEnd=Date.now();nativeTask=taskFor(this.createLogContext(this.state).task);nativeTask.goodtimeFrozen=true;}// Timer.start resets idle duration from global settings; apply the one-shot override after that reset.
const result=start();if(Number.isFinite(this.goodtimeOneShotDuration)&&this.goodtimeOneShotDuration>0){const oneShot=this.goodtimeOneShotDuration;this.goodtimeOneShotDuration=null;this.update(v=>({...v,duration:oneShot,count:oneShot*60000,elapsed:0}));}run(saveNativeState);return result;};
 timer.pause=function(){const result=pause();run(saveNativeState);return result;};
 timer.goodtimeFinishEarly=function(advance=false){const st={...this.state};if(!st.inSession||st.elapsed<1000)return pendingPhase?commitPending():false;this.pause();if(!flush())this.processLog({...this.createLogContext(st),count:st.elapsed});const earlyCycle=advance&&config.longBreakEnabled?BreakCyclePolicy.complete({...st,mode:st.mode},{progress:config.longBreakProgress,short:config.shortBreakLen??plugin.getSettings().breakLen,long:config.longBreakLen,every:config.longBreakEvery}):null;this.update(v=>({...v,elapsed:0}));this.reset();if(advance){if(earlyCycle){config.longBreakProgress=earlyCycle.progress;this.update(v=>({...v,...earlyCycle.state,inSession:false,running:false,startTime:null,elapsed:0}));save().catch(e=>event('Long-break progress save',e.message));}else this.toggleMode();if(this.state.mode==='BREAK'?config.autoStartBreak:config.autoStartFocus)this.start();}return true;};
}


const historyPath=O.normalizePath(plugin.manifest.dir+'/goodtime-import-history.json');let importHistory=[];try{if(await vault.adapter.exists(historyPath)){const h=JSON.parse(await vault.adapter.read(historyPath));if(Array.isArray(h))importHistory=h.slice(-100);}}catch(e){event('Import history read',e.message);}
const historyEvent=async(report,filename)=>{const last=importHistory.findLast?.(x=>x.file===filename)||[...importHistory].reverse().find(x=>x.file===filename);if(!report.added&&last&&last.added===0&&last.skipped===report.skipped&&last.conflicts===report.conflicts)return;importHistory.push({at:new Date().toISOString(),file:filename||'manual',added:report.added,skipped:report.skipped,conflicts:report.conflicts});importHistory=importHistory.slice(-100);try{await vault.adapter.write(historyPath,JSON.stringify(importHistory,null,2));}catch(e){event('Import history write',e.message);}};
const exclusionsPath=O.normalizePath(plugin.manifest.dir+'/goodtime-exclusions.json');
let exclusions=Object.create(null),exclusionsError=null;
try{if(await vault.adapter.exists(exclusionsPath)){const obj=JSON.parse(await vault.adapter.read(exclusionsPath));if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Invalid exclusions file');Object.assign(exclusions,obj);}}catch(e){exclusionsError=e;event('Exclusions read error',e.message);new O.Notice('Goodtime exclusions unavailable. Restore the file before importing.');}
const persistExclusions=async next=>{if(exclusionsError)throw exclusionsError;await vault.adapter.write(exclusionsPath,JSON.stringify(next,null,2));exclusions=Object.assign(Object.create(null),next);};
const importedRow=(r,task,mapped)=>{const tag=safe(mapped.tag||r.label).replace(/[^\p{L}\p{N}_/-]+/gu,'-');return {...r,notes:config.includeNotes?r.notes:'',source:r.source||'Goodtime',taskPath:r.taskPath||task.path||'',taskName:r.taskName||task.name||'',tag:r.tag||(config.tagMode==='none'?'':v06MappedTag(r.label,config))};};
const importText=async(text,preview=false,sharedSeen=null,filename='manual')=>{if(exclusionsError)throw exclusionsError;const rows=parse(text,config.durationUnit,config.importTimezone),seen=sharedSeen||await readRecords(),buckets=makeBuckets(seen.values());let added=0,skipped=0,conflicts=0,excluded=0;const details=[],review=[];for(const r of rows){if(v06Excluded(r,exclusions)){skipped++;excluded++;continue;}const id=key(r),s=plugin.getSettings(),mode=r.is_break?'BREAK':'WORK';if((!config.includeArchived&&r.is_archived)||(s.logLevel!=='ALL'&&s.logLevel!==mode)){skipped++;continue;}const match=classify(r,seen,buckets,config.includeNotes);if(match.kind!=='new'){if(match.kind==='conflict'){conflicts++;details.push(match.reason+': '+r.end+' '+r.label);review.push({incoming:r,prior:match.prior,reason:match.reason});}else{skipped++;if(match.upgrade)review.push({incoming:r,prior:match.prior,reason:'Optional precision upgrade from minute to exact timestamp'});}continue;}if(preview){added++;seen.set(id,r);if(!buckets.has(bucketKey(r)))buckets.set(bucketKey(r),[]);buckets.get(bucketKey(r)).push(r);continue;}const end=Date.parse(r.end),begin=end-r.duration*60000,mapped=Object.prototype.hasOwnProperty.call(config.labels,r.label)?config.labels[r.label]:{};const task=taskFor({...DEFAULT_TASK,path:r.taskPath||mapped.path||'',name:r.taskName||mapped.name||r.label,description:mapped.name||r.label},true);const file=await historical(mode,task,end);if(!file)throw Error('Enable logging and configure a destination first');const log={mode,duration:r.duration,begin,end,session:r.duration,task,finished:true,goodtime:r,comment:config.includeNotes?r.notes:''};const stored=importedRow(r,task,mapped),line=await formatRow(stored,log,file);let written=false;await vault.process(file,old=>{if(lineRef(line).some(m=>noteLines(old).some(x=>!x.skip&&lineRef(x.line).some(n=>refToken(n)===refToken(m))))||old.includes('<!-- goodtime:v1:'+id+':'))return old;written=true;return insertRow(old,line,sectionFor(file,task,true));});noteCache.delete(file.path);seen.set(id,stored);if(!buckets.has(bucketKey(stored)))buckets.set(bucketKey(stored),[]);buckets.get(bucketKey(stored)).push(stored);if(written){added++;lastPath=file.path;}else skipped++;}const report={added,skipped,conflicts,excluded,details,review};if(!preview){event('Import',`${added} imported, ${skipped} skipped, ${conflicts} conflicts`);await historyEvent(report,filename);if(added&&lastPath){config.lastPath=lastPath;await save();}new O.Notice(`Goodtime: ${added} imported, ${skipped} skipped, ${conflicts} conflicts`,8000);}return report;};
// Conflict replacement is explicit, only for exactly one currently referenced single-line record.
const replaceConflict=async item=>{if(!item.prior)throw Error('Ambiguous record; resolve manually');const seen=await readRecords(),current=seen.get(key(item.prior));if(!current||!sameMetadata(current,item.prior,true))throw Error('Original record changed since preview; reopen import');const target=item.incoming,other=seen.get(key(target));if(other&&key(target)!==key(current))throw Error('Incoming identity is already present');const lookup=aliases(index),locations=[];for(const file of vault.getMarkdownFiles()){const old=await readCached(vault,file,noteCache),lines=noteLines(old);for(const [i,{line,skip}] of lines.entries()){if(skip)continue;const refs=lineRef(line);if(refs.length===1&&key(index[lookup.get(refToken(refs[0]))]||{})===key(current)&&/^\s*[-*+|]\s?/.test(line))locations.push({file,old,i,line});}}
if(locations.length!==1)throw Error('Replacement requires one unambiguous compact session line. Migrate old comments or remove duplicate references first.');const loc=locations[0],merged={...current,...target,notes:config.includeNotes?target.notes:current.notes,source:current.source||target.source||'Goodtime',taskPath:current.taskPath||target.taskPath||'',taskBlock:current.taskBlock||target.taskBlock||'',tag:target.tag||current.tag||''};const style=loc.line.startsWith('|')?'table':styleFor()==='table'||styleFor()==='templater'?'compact':styleFor();const draft={...index},ref=await stageRef(merged,draft,style==='table'),line=formatLine(merged,style,config,ref,(v,f)=>O.moment(v).format(f)),nl=loc.old.includes('\r\n')?'\r\n':'\n',lines=loc.old.split(/\r?\n/);lines[loc.i]=line;const next=layoutTables(lines.join(nl));const before={...index};const backupPath=O.normalizePath(plugin.manifest.dir+'/goodtime-conflict-'+Date.now()+'.json');await vault.adapter.write(backupPath,JSON.stringify({path:loc.file.path,old:loc.old,next,index:before},null,2));await persistIndex(draft);try{await vault.process(loc.file,text=>{if(text!==loc.old)throw Error('Note changed since preview');return next;});noteCache.delete(loc.file.path);}catch(e){if(await vault.read(loc.file)===loc.old)await persistIndex(before);throw e;}event('Conflict resolved',item.reason+' | '+loc.file.path);new O.Notice('Updated one session; backup saved');};
const reviewImport=(review,after)=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h2',{text:'Review changed sessions'});m.contentEl.createEl('p',{text:'Default is keep original. Only explicitly accepted records are replaced. Ambiguous records require manual review.'});const choices=[];for(const item of review.slice(0,100)){const section=m.contentEl.createDiv({cls:'gt-conflict'});section.createEl('h4',{text:item.reason});const display=r=>r?`${r.end} · ${r.is_break?config.restName:config.workName} · ${humanDuration(r.duration)} · ${r.label||'(default)'} · ${r.interruptions}m interruptions · ${r.notes||'No notes'}`:'Multiple candidates';section.createEl('p',{text:'Existing: '+display(item.prior)});section.createEl('p',{text:'Incoming: '+display(item.incoming)});if(item.prior)new O.Setting(section).setName('Accept incoming').addToggle(t=>t.setValue(false).onChange(v=>{const i=choices.indexOf(item);if(v&&i<0)choices.push(item);if(!v&&i>=0)choices.splice(i,1);}));}new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Apply selected replacements').setCta().onClick(()=>{m.close();run(async()=>{let done=0;for(const item of choices)try{await replaceConflict(item);done++;}catch(e){event('Conflict not changed',e.message);new O.Notice(e.message,9000);}new O.Notice(done+' replacements applied; unselected records unchanged');if(after)await after();});})).addButton(b=>b.setButtonText('Keep originals').onClick(()=>{m.close();if(after)run(after);}));m.open();};
// Single flight across manual and automatic inbox scans; hash contents, not filenames/mtime.
let scanBusy=false,scanCancelled=false;
const scan=(manual=true)=>{if(scanBusy){if(manual)new O.Notice('An inbox scan is already running.');return;}scanBusy=true;scanCancelled=false;return run(async()=>{try{if(!manual&&!config.auto)return;const prefix=config.folder.replace(/^\/+|\/+$/g,'');if(!prefix)throw Error('Choose a dedicated non-root inbox folder');const fingerprints=config.inboxFingerprints&&typeof config.inboxFingerprints==='object'?{...config.inboxFingerprints}:{};let seen=null,processed=0,unchanged=0;for(const f of vault.getFiles().filter(f=>f.path.startsWith(prefix+'/')&&/^(csv|json)$/i.test(f.extension)&&!/^focus-backup-/i.test(f.name||f.path.split('/').pop()))){if(scanCancelled||(!manual&&!config.auto))break;try{const text=await vault.read(f),signature=JSON.stringify([config.durationUnit,config.importTimezone,config.includeNotes,config.includeArchived,plugin.getSettings().logLevel]),digest=Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',new TextEncoder().encode(signature+'\n'+text))),b=>b.toString(16).padStart(2,'0')).join('');if(!manual&&Object.prototype.hasOwnProperty.call(fingerprints,f.path)&&fingerprints[f.path]===digest){unchanged++;continue;}seen??=await readRecords();await importText(text,false,seen,f.path);Object.defineProperty(fingerprints,f.path,{value:digest,enumerable:true,configurable:true,writable:true});config.inboxFingerprints=fingerprints;await save();processed++;}catch(e){event('Inbox scan error',f.path+': '+e.message);if(manual)new O.Notice(f.path+': '+e.message,10000);}}if(manual)new O.Notice(`Inbox: ${processed} processed, ${unchanged} unchanged`);}finally{scanBusy=false;}});};
const stopScan=()=>{scanCancelled=true;importPickerOpen=false;config.auto=false;run(save);new O.Notice('Automatic inbox scanning stopped. Current file may finish.');};
plugin.addCommand({id:'goodtime-stop-scan',name:'Goodtime: Stop automatic inbox imports',callback:stopScan});
let importPickerOpen=false;this.addCommand({id:'goodtime-import',name:'Goodtime: Import JSON or CSV',callback:()=>{if(importPickerOpen)return new O.Notice('Import file picker already open');importPickerOpen=true;const input=document.createElement('input');input.type='file';input.accept='.csv,.json';input.oncancel=()=>{importPickerOpen=false;};input.onchange=()=>{importPickerOpen=false;const f=input.files?.[0];if(f)run(async()=>{const text=await f.text(),report=await importText(text,true,null,f.name),m=new O.Modal(plugin.app);m.contentEl.createEl('h2',{text:'Goodtime import preview'});m.contentEl.createEl('p',{text:`${report.added} new, ${report.skipped} skipped, ${report.conflicts} conflicts. ${report.review.length} reviewable changes or precision upgrades; ${report.excluded||0} intentionally excluded.`});for(const detail of report.details.slice(0,50))m.contentEl.createEl('p',{text:detail});let submitted=false;const row=new O.Setting(m.contentEl);row.addButton(b=>b.setButtonText('Import new sessions').setCta().onClick(()=>{if(submitted)return;submitted=true;m.close();run(()=>importText(text,false,null,f.name));}));if(report.review.length)row.addButton(b=>b.setButtonText('Review changes').onClick(()=>{if(submitted)return;submitted=true;m.close();reviewImport(report.review,()=>importText(text,false,null,f.name));}));row.addButton(b=>b.setButtonText('Cancel').onClick(()=>m.close()));m.open();});};input.click();}});
this.addCommand({id:'goodtime-scan',name:'Goodtime: Import inbox folder',callback:()=>scan(true)});
const collect=async()=>{const imported=await readRecords(),all=new Map(imported),buckets=makeBuckets(imported.values());for(const f of vault.getMarkdownFiles()){const text=await readCached(vault,f,noteCache);for(const {line,skip} of noteLines(text)){if(skip)continue;const r=legacyFromLine(line,parseLegacyDate);if(!r)continue;const result=classify(r,all,buckets,true);if(result.kind==='new'){all.set(key(r),r);if(!buckets.has(bucketKey(r)))buckets.set(bucketKey(r),[]);buckets.get(bucketKey(r)).push(r);}}}return [...all.values()].sort((a,b)=>a.end.localeCompare(b.end));};
// All operations below are serialized by the existing run() queue.
const deletePath=O.normalizePath(plugin.manifest.dir+'/goodtime-delete-last.json');
const v06SessionCaption=r=>`${O.moment(r.end).format(config.timeFormat)} · ${r.is_break?config.restName:config.workName} · ${humanDuration(r.duration)} · ${r.label||'No label'}${r.taskPath?' · '+v06NoteName(r.taskPath):''}`;
const v06Modal=title=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h2',{text:title});return m;};
const v06AllNotes=async()=>{const out=[];for(const f of vault.getMarkdownFiles())out.push({path:f.path,old:await vault.read(f)});return out;};
const v06ValidatePlan=async plan=>{for(const x of plan){const f=vault.getAbstractFileByPath(x.path);if(!(f instanceof O.TFile)||await vault.read(f)!==x.old)throw Error('Note changed since preview: '+x.path);}};
const v06ApplyDeletion=async(plan,selected,blockImports)=>{
  if(!plan.length)throw Error('No recognized session lines selected');if(indexError)throw indexError;if(blockImports&&exclusionsError)throw exclusionsError;
  await v06ValidatePlan(plan);const ids=new Set(plan.flatMap(x=>x.removed.map(r=>r.key))),when=new Date().toISOString(),next={...exclusions},before={...exclusions};
  const matching=selected.filter(r=>ids.has(key(r)));const token=Date.now()+'-'+Math.random().toString(36).slice(2,8);
  if(blockImports)for(const r of matching)next[key(r)]={session:r,deletedAt:when,operation:token};
  const payload={schema:'goodtime-deletion-v1',operation:token,at:when,changes:plan,selected:matching,blocked:blockImports,exclusionsBefore:before,exclusionsAfter:next};
  const immutable=O.normalizePath(plugin.manifest.dir+'/goodtime-delete-'+token+'.json');
  await vault.adapter.write(immutable,JSON.stringify(payload));await vault.adapter.write(deletePath,JSON.stringify(payload));
  // A stale journal entry must not recreate a deliberately removed record.
  if(pending.some(x=>ids.has(x.id))){const previous=pending;pending=pending.filter(x=>!ids.has(x.id));try{await persistPending();}catch(e){pending=previous;throw e;}}
  let done=0;
  try{
    for(const x of plan){const f=vault.getAbstractFileByPath(x.path);await vault.process(f,text=>{if(text!==x.old)throw Error('Note changed during deletion: '+x.path);return x.next;});noteCache.delete(x.path);done++;}
    if(blockImports)await persistExclusions(next);
  }catch(e){event('Deletion partial',`${done}/${plan.length} notes: ${e.message}`);throw Error(`Deletion interrupted after ${done} notes. Backup: ${immutable}. Use Undo latest deletion. ${e.message}`);}
  event('Delete sessions',`${ids.size} identities, ${done} notes, exclusions ${blockImports}`);new O.Notice(`Removed ${ids.size} session identities from ${done} notes. Backup saved.`,9000);await v06RefreshDashboards();
};
const deletionWithTaskLinks=async(files,chosen)=>{const plan=v06DeletionPlan(files,new Set(chosen.map(key)),index,parseLegacyDate),ids=new Set(plan.flatMap(x=>x.removed.map(r=>r.key))),tokens=new Set(await Promise.all(chosen.filter(r=>ids.has(key(r))).map(refId)));for(const f of files){const x=plan.find(p=>p.path===f.path),old=x?.next??f.old,nl=old.includes('\r\n')?'\r\n':'\n';const next=noteLines(old).filter(({line,skip})=>skip||!/^\s*(?:>\s*)*- (?:🍅|🔗) .*<!-- gt-task-session:([a-f0-9]{32}) -->\s*$/u.test(line)||!tokens.has(line.match(/<!-- gt-task-session:([a-f0-9]{32}) -->\s*$/)[1])).map(x=>x.line).join(nl);if(next!==old){if(x)x.next=next;else plan.push({path:f.path,old:f.old,next,removed:[]});}}return plan;};
const openDeletion=(initial=null)=>run(async()=>{
  const rows=await collect(),m=v06Modal('Manage session logs'),selected=new Set(initial?[key(initial)]:[]);let blockImports=true,query='',plan=null,archiveFilter='active';const matches=r=>(archiveFilter==='all'||Boolean(r.is_archived)===(archiveFilter==='archived'))&&(!query||[v06SessionCaption(r),r.source,r.notes,r.taskName,r.taskPath,r.tag].join(' ').toLowerCase().includes(query));
  m.contentEl.createEl('p',{text:'Deleting removes the selected complete log lines, not tasks or notes. Keep metadata and aliases for recovery. Generated task links are removed too; manually editable task counters are not decremented. You can also prevent these records from returning in a later import.'});
  const status=m.contentEl.createEl('p',{cls:'gt06-help'}),list=m.contentEl.createDiv({cls:'gt06-delete-list'}),actions=m.contentEl.createDiv(),preview=m.contentEl.createDiv({cls:'gt06-delete-preview'});
  const invalidate=()=>{plan=null;preview.empty();status.setText(selected.size+' selected of '+rows.length);};
  const draw=()=>{list.empty();const found=rows.slice().reverse().filter(matches);for(const r of found.slice(0,300)){const row=list.createEl('label',{cls:'gt06-delete-row'}),check=row.createEl('input',{attr:{type:'checkbox'}});check.checked=selected.has(key(r));check.onchange=()=>{if(check.checked)selected.add(key(r));else selected.delete(key(r));invalidate();};row.createSpan({text:v06SessionCaption(r)+' · '+(r.source||'Unknown')+(r.is_archived?' · Archived':'')+(r.notes?' · '+r.notes:'')});}if(found.length>300)list.createEl('small',{text:'First 300 matches; narrow your search.'});};
  const search=new O.Setting(actions).setName('Search').addText(t=>t.setPlaceholder('Date, label, note or source').onChange(v=>{query=v.toLowerCase().trim();draw();}));
  new O.Setting(actions).setName('Status').addDropdown(d=>d.addOption('active','Active').addOption('archived','Archived').addOption('all','All').setValue(archiveFilter).onChange(v=>{archiveFilter=v;invalidate();draw();}));
  new O.Setting(actions).addButton(b=>b.setButtonText('Select all').onClick(()=>{for(const r of rows)selected.add(key(r));invalidate();draw();})).addButton(b=>b.setButtonText('Select filtered').onClick(()=>{selected.clear();for(const r of rows.filter(matches))selected.add(key(r));invalidate();draw();}));
  const archive=value=>run(async()=>{if(indexError)throw indexError;const draft={...index};let changed=0;const skipped=[];const marked=new Set();const lookup=aliases(index);for(const f of vault.getMarkdownFiles())for(const {line,skip} of noteLines(await readCached(vault,f,noteCache)))if(!skip)for(const m of lineRef(line)){const id=lookup.get(refToken(m));if(id)marked.add(id);}for(const r of rows.filter(r=>selected.has(key(r)))){const id=await refId(r);if(!draft[id]||!marked.has(id)){skipped.push(r);continue;}if(!!draft[id].is_archived===value)continue;draft[id]={...draft[id],is_archived:value};changed++;}if(changed){await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-archive-'+Date.now()+'.json'),JSON.stringify(index));await persistIndex(draft);}m.close();new O.Notice(`${changed} sessions ${value?'archived':'unarchived'}; ${skipped.length} legacy records skipped (migrate first).`);await v06RefreshDashboards();});
  new O.Setting(actions).addButton(b=>b.setButtonText('Archive selected').onClick(()=>archive(true))).addButton(b=>b.setButtonText('Unarchive selected').onClick(()=>archive(false)));
  // Keep search above the list without removing its event listeners.
  m.contentEl.insertBefore(actions,list);
  new O.Setting(actions).setName('Block re-import').setDesc('Recommended for test records. Uncheck if a later import should restore them.').addToggle(t=>t.setValue(true).onChange(v=>{blockImports=v;invalidate();}));
  new O.Setting(actions).addButton(b=>b.setButtonText('Clear selection').onClick(()=>{selected.clear();invalidate();draw();})).addButton(b=>b.setButtonText('Preview deletion').onClick(()=>run(async()=>{
    preview.empty();const chosen=rows.filter(r=>selected.has(key(r)));if(!chosen.length){status.setText('Select at least one session.');return;}
    plan=await deletionWithTaskLinks(await v06AllNotes(),chosen);const count=plan.reduce((n,x)=>n+x.removed.length,0),matched=new Set(plan.flatMap(x=>x.removed.map(y=>y.key)));
    status.setText(`${matched.size} of ${chosen.length} identities matched · ${count} lines · ${plan.length} notes`);for(const x of plan.slice(0,25))preview.createEl('p',{text:x.path+' · '+x.removed.length+' lines'});if(matched.size!==chosen.length)preview.createEl('p',{text:'Unrecognized or missing lines are left untouched; reformat/migrate them first if needed.'});if(!plan.length)return;
    const approved=plan,blocked=blockImports;new O.Setting(preview).addButton(btn=>btn.setButtonText('Delete selected with backup').setWarning().onClick(()=>{if(plan!==approved)return;m.close();run(()=>v06ApplyDeletion(approved,chosen,blocked));}));
  })));
  draw();invalidate();m.open();
});
const undoDeletion=()=>run(async()=>{
  if(!await vault.adapter.exists(deletePath))return new O.Notice('No deletion backup found');const payload=JSON.parse(await vault.adapter.read(deletePath));if(payload.schema!=='goodtime-deletion-v1'||!Array.isArray(payload.changes))throw Error('Invalid deletion backup');const m=v06Modal('Undo latest session deletion');m.contentEl.createEl('p',{text:`Restore up to ${payload.changes.length} notes, only if their contents still exactly match the deletion output. Other notes and later edits are untouched.`});
  new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Restore unchanged notes').setCta().onClick(()=>{m.close();run(async()=>{let done=0;const restored=new Set();for(const x of payload.changes){const f=vault.getAbstractFileByPath(x.path);if(!(f instanceof O.TFile))continue;await vault.process(f,text=>{if(text!==x.next)return text;done++;for(const r of x.removed)restored.add(r.key);return x.old;});noteCache.delete(x.path);}if(restored.size&&!exclusionsError){const next={...exclusions};for(const id of restored)if(next[id]?.operation===payload.operation){if(payload.exclusionsBefore[id])next[id]=payload.exclusionsBefore[id];else delete next[id];}await persistExclusions(next);}event('Undo deletion',`${done} notes`);new O.Notice(`Restored ${done}/${payload.changes.length} unchanged notes.`);await v06RefreshDashboards();});}));m.open();
});
const exclusionsDialog=()=>{const m=v06Modal('Import exclusions');m.contentEl.createEl('p',{text:'Removing an exclusion allows a later import to restore the session. It does not create a session by itself.'});const selected=new Set();if(exclusionsError){m.contentEl.createEl('p',{text:exclusionsError.message});m.open();return;}for(const [id,x] of Object.entries(exclusions).slice(0,500)){const row=m.contentEl.createEl('label',{cls:'gt06-delete-row'}),check=row.createEl('input',{attr:{type:'checkbox'}});check.onchange=()=>check.checked?selected.add(id):selected.delete(id);row.createSpan({text:x.session?v06SessionCaption(x.session):id});}if(Object.keys(exclusions).length>500)m.contentEl.createEl('small',{text:'Showing first 500 exclusions.'});new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Allow selected to re-import').onClick(()=>{m.close();run(async()=>{const next={...exclusions};for(const id of selected)delete next[id];await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-exclusions-backup-'+Date.now()+'.json'),JSON.stringify(exclusions));await persistExclusions(next);event('Exclusions cleared',selected.size);new O.Notice(`${selected.size} exclusions removed`);});}));m.open();};
const createBackup=async(manual=false)=>{
  const last=Date.parse(config.lastBackup||''),hours=Math.max(1,Math.min(168,Number(config.backupHours)||24));if(!manual&&(!config.autoBackup||(Number.isFinite(last)&&Date.now()-last<hours*3600000)))return;
  if(indexError)throw indexError;if(exclusionsError)throw exclusionsError;
  const folder=v06BackupFolder(config.backupFolder,config.folder),rows=await collect();let path='';for(const part of folder.split('/')){path=path?path+'/'+part:part;const f=vault.getAbstractFileByPath(path);if(!f)await vault.createFolder(path);else if(!(f instanceof O.TFolder))throw Error('Backup folder path is a file: '+path);}
  const stamp=new Date().toISOString().replace(/[:.]/g,'-')+'-'+Math.random().toString(36).slice(2,8),base=folder+'/focus-backup-'+stamp;
  const backup={schema:'goodtime-bridge-backup-v1',duration_unit:'minutes',createdAt:new Date().toISOString(),sessions:rows.map(({_gtAlias,...r})=>r),sessionIndex:index,exclusions,settings:{bridge:config,native:plugin.getSettings()},pending};
  await vault.create(base+'.json',JSON.stringify(backup,null,2));config.lastBackup=new Date().toISOString();await save();if(config.backupCsv)try{await vault.create(base+'.csv',exportCsv(rows));}catch(e){event('CSV backup failed',e.message);new O.Notice('JSON backup saved; optional CSV export failed: '+e.message);}event('Backup',base+'.json · '+rows.length+' sessions');if(manual)new O.Notice('Backup saved: '+base+'.json',8000);
};
const restoreBackupDialog=()=>{const picker=document.createElement('input');picker.type='file';picker.accept='.json';picker.onchange=()=>{const f=picker.files?.[0];if(!f)return;run(async()=>{
  if(indexError)throw Error('The current index cannot be read. Back up the corrupt index and restore a valid index file first.');const obj=JSON.parse(await f.text());if(obj.schema!=='goodtime-bridge-backup-v1'||!obj.sessionIndex||typeof obj.sessionIndex!=='object'||Array.isArray(obj.sessionIndex))throw Error('Choose a Goodtime Bridge backup JSON (v0.6 or later)');
  const base=JSON.stringify(index),draft={...index};let added=0,conflicts=0,same=0;for(const [id,raw] of Object.entries(obj.sessionIndex)){try{const r=normalize(raw);if(!/^[a-f0-9]{32}$/.test(id)||await refId(r)!==id)throw Error('Invalid identity');const a=raw._gtAlias;if(a!==undefined&&(!/^[a-f0-9]{8,32}$/.test(a)||!id.startsWith(a)))throw Error('Invalid alias');const lookup=aliases(draft);if(draft[id]){if(a&&draft[id]._gtAlias!==a){if(!draft[id]._gtAlias&&(!lookup.has(a)||lookup.get(a)===id)){draft[id]={...draft[id],_gtAlias:a};added++;}else conflicts++;}else same++;continue;}if(lookup.has(id)||a&&lookup.has(a))throw Error('Alias collision');draft[id]={...r,...(a?{_gtAlias:a}:{})};added++;}catch(e){conflicts++;}}
  const m=v06Modal('Recover missing session metadata');m.contentEl.createEl('p',{text:`${added} missing entries or aliases can be restored; ${same} already present; ${conflicts} conflicts or invalid entries skipped. No Markdown, active timer, settings, or exclusions will be overwritten.`});new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Merge metadata').setDisabled(!added).setCta().onClick(()=>{m.close();run(async()=>{if(JSON.stringify(index)!==base)throw Error('Index changed since preview; reopen backup');await persistIndex(draft);event('Metadata restored',added);new O.Notice(`${added} metadata entries restored`);await v06RefreshDashboards();});}));m.open();});};picker.click();};
const v06RefreshDashboards=async()=>{for(const leaf of plugin.app.workspace.getLeavesOfType('goodtime-focus-dashboard'))try{await drawDashboard(leaf.view);}catch(e){event('Dashboard refresh failed',e.message);}};
plugin.addCommand({id:'goodtime-manage-sessions',name:'Goodtime: Manage and delete sessions',callback:()=>openDeletion()});
plugin.addCommand({id:'goodtime-delete-undo',name:'Goodtime: Undo latest session deletion',callback:undoDeletion});
plugin.addCommand({id:'goodtime-backup-now',name:'Goodtime: Create history backup',callback:()=>run(()=>createBackup(true))});
plugin.addCommand({id:'goodtime-backup-recover',name:'Goodtime: Recover missing session metadata from backup',callback:restoreBackupDialog});
plugin.addCommand({id:'goodtime-exclusions',name:'Goodtime: Manage import exclusions',callback:exclusionsDialog});
plugin.registerInterval(window.setInterval(()=>{if(config.autoBackup)run(()=>createBackup(false));},60000));
for(const format of ['csv','json'])this.addCommand({id:'goodtime-export-'+format,name:'Goodtime: Export sessions as '+format.toUpperCase(),callback:()=>run(async()=>{const rows=await collect();const path='goodtime-export-'+Date.now()+'.'+format;await vault.create(path,format==='csv'?exportCsv(rows):JSON.stringify({sessions:rows.map(r=>Object.fromEntries(columns.map(c=>[c,r[c]])))},null,2));new O.Notice('Exported '+rows.length+' sessions to '+path);})});
plugin.addCommand({id:'goodtime-export-history',name:'Export enriched focus history as JSON',callback:()=>run(async()=>{const rows=await collect(),path='focus-history-'+Date.now()+'.json';await vault.create(path,JSON.stringify({duration_unit:'minutes',schema:'goodtime-bridge-history-v1',sessions:rows.map(({_gtAlias,...r})=>r)},null,2));new O.Notice('Exported '+rows.length+' sessions to '+path);})});
const folderPaths=()=>{const out=[];O.Vault.recurseChildren(vault.getRoot(),f=>{if(f instanceof O.TFolder)out.push(f.path==='/'?'':f.path);});return out;};
const suggest=(setting,value,change,paths)=>{setting.addText(t=>{const input=t.inputEl;t.setValue(value||'');if(typeof O.AbstractInputSuggest==='function'){class PathSuggest extends O.AbstractInputSuggest{getSuggestions(query){const q=query.toLowerCase().trim().split(/\s+/),all=[...new Set(paths())],matches=all.filter(p=>q.every(k=>p.toLowerCase().includes(k))).sort((a,b)=>a.localeCompare(b)).slice(0,60).map(path=>({path,manual:false}));if(query.trim()&&!all.includes(query.trim()))matches.push({path:query.trim(),manual:true});return matches;}renderSuggestion(item,el){el.setText(item.manual?'Use typed path: '+item.path:item.path||'(Vault root)');}selectSuggestion(item){this.setValue(item.path);change(item.path);this.close();}}const picker=new PathSuggest(plugin.app,input);picker.limit=61;return;}const doc=input.ownerDocument,wrap=doc.createElement('div');wrap.style.cssText='position:relative;min-width:180px;flex:1';input.parentNode.insertBefore(wrap,input);wrap.appendChild(input);input.style.width='100%';const menu=wrap.createDiv({cls:'suggestion-container'});menu.style.cssText='position:absolute;top:100%;left:0;right:0;z-index:100;max-height:230px;overflow:auto;background:var(--background-primary);border:1px solid var(--background-modifier-border);border-radius:6px;box-shadow:var(--shadow-s)';menu.hidden=true;menu.style.display='none';input.setAttribute('role','combobox');input.setAttribute('aria-autocomplete','list');menu.setAttribute('role','listbox');let matches=[],active=0,committed=value||'';const close=()=>{menu.hidden=true;menu.style.display='none';input.setAttribute('aria-expanded','false');};const choose=p=>{input.value=p;committed=p;change(p);close();};const refresh=()=>{menu.empty();const q=input.value.toLowerCase().trim().split(/\s+/);matches=[...new Set(paths())].filter(p=>q.every(k=>p.toLowerCase().includes(k))).sort((a,b)=>a.localeCompare(b)).slice(0,60);active=0;for(const p of matches){const item=menu.createDiv({cls:'suggestion-item',text:p||'(Vault root)'});item.setAttribute('role','option');item.addEventListener('mousedown',e=>e.preventDefault());item.onclick=()=>choose(p);}if(!matches.length)menu.createDiv({text:'No matches. Enter to use typed path.'});menu.hidden=false;menu.style.display='block';input.setAttribute('aria-expanded','true');highlight();};const highlight=()=>Array.from(menu.querySelectorAll('[role=option]')).forEach((el,i)=>{el.classList.toggle('is-selected',i===active);el.setAttribute('aria-selected',String(i===active));});input.addEventListener('focus',refresh);input.addEventListener('input',refresh);input.addEventListener('keydown',e=>{if(e.key==='Escape'){input.value=committed;close();}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(menu.hidden)refresh();else active=Math.max(0,Math.min(matches.length-1,active+(e.key==='ArrowDown'?1:-1)));highlight();menu.children[active]?.scrollIntoView({block:'nearest'});}else if(e.key==='Enter'){e.preventDefault();choose(!menu.hidden&&matches.length?matches[active]:input.value.trim());}});input.addEventListener('blur',()=>{if(!menu.hidden){input.value=committed;close();}});});};
// A single real Obsidian setting tab with seven internal sections.
const tab=plugin.settingTab;
const v06NativeDefaults={...PomodoroSettings.DEFAULT_SETTINGS};
const v06Tabs=['General','Timer','Appearance','Labels & tasks','Logging','Data & backup','Dashboard'];
let activeSettings='General';
const v06SetNative=(k,v)=>{tab.updateSettings({[k]:v});if(k==='breakLen')config.shortBreakLen=Number(v);v06RefreshViews();};
const v06RefreshViews=()=>{paintFlow();for(const leaf of plugin.app.workspace.getLeavesOfType(VIEW_TYPE_TIMER))leaf.view.goodtimeRefreshSession?.();for(const leaf of plugin.app.workspace.getLeavesOfType('goodtime-focus-dashboard'))leaf.view.contentEl?.classList.toggle('gt06-compact',!!config.compactUI);};
const v06SetConfig=(k,v)=>{if(k==='dayStartTime'&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(v)))return new O.Notice('Use a valid 24-hour time such as 04:00');const heading=k.match(/^(daily|weekly|file|task)Heading(?:Level)?$/);if(heading&&config[k]!==v){const kind=heading[1];config.headingPrevious??={};if(!Object.prototype.hasOwnProperty.call(config.headingPrevious,kind))config.headingPrevious[kind]=HeadingPolicy.target(config[kind+'Heading'],config[kind+'HeadingLevel']);}config[k]=v;if(k==='shortBreakLen')tab.updateSettings({breakLen:Number(v)});if(k==='longBreakEnabled')tab.updateSettings({breakLen:Number(config.shortBreakLen??plugin.getSettings().breakLen)});run(save);v06RefreshViews();if(['dashboardTitle','dashboardDateFormat','dashboardHeatmap','dashboardHistory','dashboardHistoryColumns','showArchivedDashboard'].includes(k))v06RefreshDashboards?.();};
const v06IconButton=(parent,icon,tip,onClick)=>{const b=parent.createEl('button',{cls:'gt06-icon',attr:{type:'button','aria-label':tip,'data-gt-tip':tip}});O.setIcon(b,icon);b.onclick=onClick;return b;};
const v06LabelNames=()=>Array.from(new Set([config.defaultLabel,...Object.keys(config.labels||{}),...Object.values(index).map(r=>r.label)].filter(Boolean))).sort((a,b)=>a.localeCompare(b));
const v06UseLabel=label=>{config.defaultLabel=label;if(config.tagMode==='mapped')config.defaultTag=v06MappedTag(label,config);run(save);v06RefreshViews();};
const v06ProfileApply=(name)=>applyProfile(name);
const v06Defaults=(native,k)=>native?v06NativeDefaults[k]:bridgeDefaults[k];
const v06Resettable=(row,native,k,reset)=>{
  const btn=v06IconButton(row.controlEl,'rotate-ccw','Reset to default',()=>{reset();tab.display();});btn.classList.add('gt06-reset');
  const refresh=()=>{const cur=native?plugin.getSettings()[k]:config[k];const equal=JSON.stringify(cur)===JSON.stringify(v06Defaults(native,k));btn.hidden=equal;btn.style.display=equal?'none':'';};refresh();return refresh;
};
const v06Number=(el,k,label,min,max,native=false,desc='',step=1)=>{
  const row=new O.Setting(el).setName(label).setDesc(desc),get=()=>native?plugin.getSettings()[k]:config[k],put=v=>native?v06SetNative(k,v):v06SetConfig(k,v);let refresh=()=>{};
  row.addText(t=>{t.setValue(String(get()));Object.assign(t.inputEl,{type:'number',min:String(min),max:String(max),step:String(step)});t.inputEl.addEventListener('change',()=>{const n=Number(t.inputEl.value);if(t.inputEl.value.trim()===''||!Number.isFinite(n)||n<min||n>max||(step===1&&!Number.isInteger(n))){t.setValue(String(get()));new O.Notice(`Enter a value from ${min} to ${max}`);return;}put(n);refresh();});});
  refresh=v06Resettable(row,native,k,()=>put(v06Defaults(native,k)));return row;
};
const v06Toggle=(el,k,label,desc='',native=false,redraw=false)=>{const row=new O.Setting(el).setName(label).setDesc(desc),put=v=>native?v06SetNative(k,v):v06SetConfig(k,v);let refresh=()=>{};row.addToggle(t=>t.setValue(Boolean(native?plugin.getSettings()[k]:config[k])).onChange(v=>{put(v);if(redraw)tab.display();else refresh();}));refresh=v06Resettable(row,native,k,()=>put(v06Defaults(native,k)));return row;};
const v06Text=(el,k,label,desc='',native=false)=>{const row=new O.Setting(el).setName(label).setDesc(desc),put=v=>native?v06SetNative(k,v):v06SetConfig(k,v);let refresh=()=>{};row.addText(t=>t.setValue(String((native?plugin.getSettings()[k]:config[k])??'')).onChange(v=>{put(v);refresh();}));refresh=v06Resettable(row,native,k,()=>put(v06Defaults(native,k)));return row;};
const v06Select=(el,k,label,options,desc='',native=false,redraw=false)=>{const row=new O.Setting(el).setName(label).setDesc(desc),put=v=>native?v06SetNative(k,v):v06SetConfig(k,v);let refresh=()=>{};row.addDropdown(d=>{for(const [v,n] of Object.entries(options))d.addOption(v,n);d.setValue(String(native?plugin.getSettings()[k]:config[k])).onChange(v=>{put(v);if(redraw)tab.display();else refresh();});});refresh=v06Resettable(row,native,k,()=>put(v06Defaults(native,k)));return row;};
const v06Path=(el,k,label,paths,desc='',native=false)=>{const row=new O.Setting(el).setName(label).setDesc(desc),put=v=>native?v06SetNative(k,v):v06SetConfig(k,v);let refresh=()=>{};suggest(row,native?plugin.getSettings()[k]:config[k],v=>{put(v);refresh();},paths);refresh=v06Resettable(row,native,k,()=>put(v06Defaults(native,k)));return row;};
const v06Color=(el,k,label)=>{const row=new O.Setting(el).setName(label);let refresh=()=>{};row.addColorPicker(p=>p.setValue(config[k]).onChange(v=>{v06SetConfig(k,v);refresh();}));refresh=v06Resettable(row,false,k,()=>v06SetConfig(k,bridgeDefaults[k]));return row;};
const v06Heading=(el,name,desc='')=>{el.createEl('h3',{text:name});if(desc)el.createEl('p',{cls:'gt06-help',text:desc});};
const v06Command=(el,name,label,cb,desc='')=>new O.Setting(el).setName(name).setDesc(desc).addButton(b=>b.setButtonText(label).onClick(cb));
const v06Template=(el)=>{
  const row=new O.Setting(el).setName('Custom template').setDesc('Click or drag a field to insert it at the cursor. The reference is appended automatically. One line per record.');
  row.settingEl.classList.add('gt06-template-row');let input,refresh=()=>{};
  row.addTextArea(t=>{input=t.inputEl;t.setValue(config.logTemplate).onChange(v=>{config.logTemplate=v;run(save);preview();refresh();});});
  const chips=el.createDiv({cls:'gt06-chips'}),sample=el.createEl('pre',{cls:'gt06-template-preview'});
  const fields=['type','icon','duration','duration_seconds','begin','end','date','label','tag','task','task_name','task_link','task_time_link','task_block','source','interruptions','notes','comment','secondary_tasks'];
  const preview=()=>{try{sample.setText(formatLine({end:'2026-01-01T09:25:00Z',duration:25,label:'Study',tag:'study',taskPath:'Projects/Research.md',taskName:'Read chapter',taskBlock:'^abc1',source:'Example',interruptions:0,notes:'Reviewed chapter 4',secondaryTasks:[{path:'Notes.md',block:'example',name:'Read appendix'}]},'custom',config,formatRef('a1b2c3d4'),(v,f)=>O.moment(v).format(f)));}catch(e){sample.setText(e.message);}};
  const insert=field=>{if(!fields.includes(field))return;const result=v06InsertToken(input.value,input.selectionStart??input.value.length,input.selectionEnd??input.value.length,field);input.value=result.text;input.focus();input.setSelectionRange(result.caret,result.caret);input.dispatchEvent(new Event('input',{bubbles:true}));};
  for(const field of fields){const b=chips.createEl('button',{text:field,attr:{type:'button',draggable:'true','aria-label':'Insert '+field}});b.onclick=()=>insert(field);b.addEventListener('dragstart',e=>{e.dataTransfer.setData('application/x-goodtime-field',field);e.dataTransfer.setData('text/plain','{{'+field+'}}');e.dataTransfer.effectAllowed='copy';});}
  // Native textarea drop inserts the text/plain token at the actual drop caret.
  input.addEventListener('dragover',e=>{if(Array.from(e.dataTransfer?.types||[]).includes('text/plain')&&e.dataTransfer)e.dataTransfer.dropEffect='copy';});
  refresh=v06Resettable(row,false,'logTemplate',()=>v06SetConfig('logTemplate',bridgeDefaults.logTemplate));preview();
};
const v06LabelsEditor=el=>{
  v06Heading(el,'Label mappings','A label is a Goodtime category; a tag is an optional Markdown #tag. Mapping associates an imported label with a tag, a color, or a task note. The original label is kept for exports.');
  for(const [label,m] of Object.entries(config.labels||{})){
    const card=el.createDiv({cls:'gt06-mapping'});let draft={label,...m};card.createEl('h4',{text:label});
    new O.Setting(card).setName('Label').addText(t=>t.setValue(label).onChange(v=>draft.label=v.trim()));
    new O.Setting(card).setName('Tag').addText(t=>t.setValue(m.tag||'').onChange(v=>draft.tag=v.trim().replace(/^#+/,'')));
    new O.Setting(card).setName('Color').addColorPicker(p=>p.setValue(m.color||config.accent).onChange(v=>draft.color=v));
    const advanced=card.createEl('details');advanced.createEl('summary',{text:'Optional task mapping'});
    suggest(new O.Setting(advanced).setName('Task note'),m.path||'',v=>draft.path=v,()=>vault.getMarkdownFiles().map(f=>f.path));
    new O.Setting(advanced).setName('Task display name').addText(t=>t.setValue(m.name||'').onChange(v=>draft.name=v.trim()));
    new O.Setting(card).addButton(b=>b.setButtonText('Save').onClick(()=>{const n=draft.label.trim();if(!n||['__proto__','constructor','prototype'].includes(n)||(n!==label&&Object.prototype.hasOwnProperty.call(config.labels,n)))return new O.Notice('Choose a unique label');if(n!==label)delete config.labels[label];Object.defineProperty(config.labels,n,{value:{tag:draft.tag||'',color:draft.color||config.accent,path:draft.path||'',name:draft.name||''},enumerable:true,writable:true,configurable:true});if(config.defaultLabel===label)config.defaultLabel=n;if(config.tagMode==='mapped'&&config.defaultLabel===n)config.defaultTag=draft.tag||'';run(save);v06RefreshViews();tab.display();})).addButton(b=>b.setButtonText('Use').onClick(()=>{v06UseLabel(label);tab.display();})).addButton(b=>b.setButtonText('Remove').onClick(()=>{delete config.labels[label];if(config.defaultLabel===label&&config.tagMode==='mapped')config.defaultTag='';run(save);v06RefreshViews();tab.display();}));
    card.createEl('small',{text:'Changes affect future sessions and imports only; recorded identities stay unchanged.'});
  }
  let name='';new O.Setting(el).setName('New label').addText(t=>t.onChange(v=>name=v.trim())).addButton(b=>b.setButtonText('Add').onClick(()=>{if(!name||['__proto__','constructor','prototype'].includes(name)||Object.prototype.hasOwnProperty.call(config.labels,name))return new O.Notice('Choose a unique label');Object.defineProperty(config.labels,name,{value:{tag:'',color:config.accent,path:'',name:''},enumerable:true,writable:true,configurable:true});run(save);v06RefreshViews();tab.display();}));
};
const v06ProfilesEditor=el=>{
  v06Heading(el,'Timer profiles','Profiles work in both modes. Save the current configuration or apply a profile while both timers are idle.');let name='';
  const snapshot=()=>{const s=plugin.getSettings();return {workLen:s.workLen,breakLen:s.breakLen,shortBreakLen:config.shortBreakLen,longBreakEnabled:config.longBreakEnabled,longBreakLen:config.longBreakLen,longBreakEvery:config.longBreakEvery,showLongBreakCounter:config.showLongBreakCounter,flowRatio:config.flowRatio,label:config.defaultLabel,tag:config.defaultTag,tagMode:config.tagMode,autoStartBreak:config.autoStartBreak,autoStartFocus:config.autoStartFocus,continueAfterZero:s.continueAfterZero,mode:config.timerMode};};
  new O.Setting(el).setName('New profile').addText(t=>t.onChange(v=>name=v.trim())).addButton(b=>b.setButtonText('Save current').onClick(()=>{if(!name||['__proto__','constructor','prototype'].includes(name)||Object.prototype.hasOwnProperty.call(config.profiles,name))return new O.Notice('Choose a unique profile name');Object.defineProperty(config.profiles,name,{value:snapshot(),enumerable:true,writable:true,configurable:true});run(save);v06RefreshViews();tab.display();}));
  for(const [n,p] of Object.entries(config.profiles||{}))new O.Setting(el).setName(n).setDesc(`${p.workLen}/${p.shortBreakLen??p.breakLen}m · ${p.longBreakEnabled?('long '+p.longBreakLen+'m every '+p.longBreakEvery):'no long break'} · ${p.flowRatio}:1 · ${p.label||'No label'}`).addButton(b=>b.setButtonText('Apply').onClick(()=>{if(v06ProfileApply(n))tab.display();})).addButton(b=>b.setButtonText('Update').onClick(()=>{config.profiles[n]=snapshot();run(save);v06RefreshViews();tab.display();})).addButton(b=>b.setButtonText('Remove').onClick(()=>{delete config.profiles[n];run(save);v06RefreshViews();tab.display();}));
};
tab.display=function(){
  const root=this.containerEl;root.empty();root.classList.add('gt06-settings');const nav=root.createDiv({cls:'gt06-settings-nav'}),el=root.createDiv({cls:'gt06-settings-body'});
  for(const name of v06Tabs){const b=nav.createEl('button',{text:name});b.classList.toggle('mod-cta',name===activeSettings);b.setAttribute('aria-pressed',String(name===activeSettings));b.onclick=()=>{activeSettings=name;this.display();};}
  if(activeSettings==='General'){
    v06Heading(el,'Notifications');v06Toggle(el,'notificationSound','Sound', '',true);const sound=v06Text(el,'customSound','Custom audio','Vault-relative audio file; leave empty for the built-in sound.',true);v06IconButton(sound.controlEl,'play','Preview sound',()=>timer?.playAudio());v06Toggle(el,'useSystemNotification','System notification','Desktop system notification instead of an Obsidian notice.',true);v06Toggle(el,'useStatusBarTimer','Status bar timer','',true);
    v06Heading(el,'Language and time');const dayStartRow=new O.Setting(el).setName('Day starts at').setDesc('Earlier end times belong to the previous logical day.');dayStartRow.addText(t=>{t.setValue(config.dayStartTime||'00:00');t.inputEl.type='time';t.inputEl.step='60';t.onChange(v=>{if(/^([01]\d|2[0-3]):[0-5]\d$/.test(v))v06SetConfig('dayStartTime',v);});});v06Resettable(dayStartRow,false,'dayStartTime',()=>v06SetConfig('dayStartTime',bridgeDefaults.dayStartTime));v06Text(el,'workName','Focus name');v06Text(el,'restName','Rest name');v06Select(el,'weekStart','First day of week',Object.fromEntries(['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map((n,i)=>[String(i),n])));v06Text(el,'timeOnlyFormat','Clock format','Moment format: HH:mm for 24-hour, hh:mm A for 12-hour.');v06Text(el,'timeFormat','Log date/time format','Moment format, for example YYYY-MM-DD HH:mm.');
  }else if(activeSettings==='Timer'){
    v06Heading(el,'Pomodoro defaults');v06Number(el,'workLen','Focus (minutes)',1,1440,true);if(config.longBreakEnabled)v06Number(el,'shortBreakLen','Short break (minutes)',0,1440,false,'Used between focus sessions; the native timer setting is kept in sync.');else v06Number(el,'breakLen','Short break (minutes)',0,1440,true);v06Toggle(el,'longBreakEnabled','Enable separate long break','After the configured number of completed focus sessions, use a longer break.',false,true);if(config.longBreakEnabled){v06Number(el,'longBreakLen','Long break duration (minutes)',1,1440);v06Number(el,'longBreakEvery','Focus sessions before long break',1,20,false);v06Toggle(el,'showLongBreakCounter','Show sessions remaining until long break');el.createEl('small',{text:'Completed focus sessions toward next long break: '+(Number(config.longBreakProgress)||0)+' / '+config.longBreakEvery});}v06Toggle(el,'autoStartBreak','Auto-start rest','Start rest when focus finishes.');v06Toggle(el,'autoStartFocus','Auto-start focus','Start focus when rest finishes.');v06Toggle(el,'continueAfterZero','Continue after zero','Logs a completion checkpoint and continues counting.',true);
    v06Heading(el,'Flow defaults');v06Number(el,'flowGoal','Focus goal (minutes)',1,1440,false,'A target only; it never caps or changes logged focus time.');v06Toggle(el,'flowReminder','Remind me to rest after one hour of uninterrupted focus');v06Number(el,'flowRatio','Focus : rest ratio',1,100,false,'Five minutes of focus at 5:1 earns one minute of rest.',0.1);v06Toggle(el,'showRestUsed','Show rest used','Off by default; shows a third total only if wanted.');v06ProfilesEditor(el);v06Heading(el,'Performance');v06Toggle(el,'lowFps','Low animation FPS','Original native timer engine option.',true);
  }else if(activeSettings==='Appearance'){
    v06Heading(el,'Layout');v06Toggle(el,'compactUI','Compact layout','Smaller clock, toolbar, task cards and dashboard metrics.');v06Toggle(el,'sharedAppearance','Shared timer appearance','Both modes use the appearance below when enabled.',false,true);v06Number(el,'clockSize','Clock diameter (px)',120,320,false,'Shrinks automatically in narrow sidebars.');v06Number(el,'compactClockSize','Compact clock diameter (px)',96,220);v06Heading(el,config.sharedAppearance?'Both timers':'Flow');v06Color(el,'accent','Focus color');v06Color(el,'restColor','Rest color');v06Number(el,'timerSize','Digit size',18,64);v06Select(el,'flowFace','Face',{ring:'Ring',digits:'Digits only',rectangle:'Rectangle'});v06Select(el,'timerFont','Font',{inherit:'Theme default',monospace:'Monospace','system-ui':'System sans'});v06Select(el,'fontWeight','Digit font weight',{400:'Normal',500:'Medium',600:'Semibold',700:'Bold',800:'Extra bold'});v06Select(el,'timerIcons','Timer icon',{none:'None',emoji:'Emoji',lucide:'Lucide icon'});v06Toggle(el,'hideSeconds','Hide seconds in both timers');v06Select(el,'ringWeight','Ring weight',{'thin':'Thin','normal':'Normal','thick':'Thick'});if(!config.sharedAppearance){v06Heading(el,'Pomodoro');v06Color(el,'pomoAccent','Focus color');v06Color(el,'pomoRestColor','Rest color');v06Number(el,'pomoSize','Digit size',18,64);v06Select(el,'pomoFace','Face',{ring:'Ring',digits:'Digits only',rectangle:'Rectangle'});v06Select(el,'pomoFont','Font',{inherit:'Theme default',monospace:'Monospace','system-ui':'System sans'});v06Select(el,'pomoFontWeight','Digit font weight',{400:'Normal',500:'Medium',600:'Semibold',700:'Bold',800:'Extra bold'});v06Select(el,'pomoTimerIcons','Timer icon',{none:'None',emoji:'Emoji',lucide:'Lucide icon'});}
  }else if(activeSettings==='Labels & tasks'){
    v06Heading(el,'Session category');const labelRow=new O.Setting(el).setName('Default label').setDesc('Used by both timers and exported to Goodtime.');let refresh=()=>{};labelRow.addDropdown(d=>{d.addOption('','No label');for(const n of v06LabelNames())d.addOption(n,n);d.setValue(config.defaultLabel).onChange(v=>{v06UseLabel(v);refresh();});});refresh=v06Resettable(labelRow,false,'defaultLabel',()=>v06UseLabel(''));v06Select(el,'tagMode','Markdown tags',{mapped:'Use label mapping',manual:'Manual tag',none:'No tag'},'Optional. A tag helps Obsidian search; a label groups sessions in statistics.',false,true);if(config.tagMode==='manual')v06Text(el,'defaultTag','Default tag','Optional #tag for both modes.');v06Heading(el,'Task name cleanup','Only affects the task_name template field, not the source task or other fields.');for(const [k,n] of [['cleanMarkdownLinks','Remove Markdown link markup'],['cleanWikiLinks','Remove wiki link markup'],['cleanDataview','Remove Dataview fields (except 🍅)'],['cleanTasksEmoji','Remove Tasks emoji metadata'],['cleanTaskTags','Remove task tags'],['cleanTaskBlockId','Remove task block ID from task name']])v06Toggle(el,k,n);v06Heading(el,'Task association');v06Toggle(el,'showTasks','Show task panel');v06Toggle(el,'followNote','Follow active note','If no explicit checklist task is selected, associate the current note with the next segment.');v06Toggle(el,'enableTaskTracking','Track checklist tasks','Enable to increment [🍅:: count] on completed work segments; missing counters are inserted before Tasks metadata.',true);v06Toggle(el,'showTaskProgress','Show task progress','',true);v06Toggle(el,'logPrimaryRef','Add session link under primary task','A child link points to the canonical session without duplicating history.');v06Toggle(el,'logSecondaryRefs','Add links under secondary tasks','🔗 links do not increment counters or duration totals.');v06Toggle(el,'autoSelectProgress','Auto-select in-progress tasks','When starting focus with no explicit tasks, select [/] tasks in the current or pinned note.');v06Toggle(el,'confirmCompletion','Review focus completion','Optional confirmation with comment and choice of keeping task associations. Closing saves as selected.');v06Toggle(el,'showTaskBlockLink','Display task block ID in logs','The task ID differs from the session reference. Obsidian may hide source block IDs.');v06Command(el,'Select inline task by block link','Select',()=>v07LinkDialog());el.createEl('small',{text:'Also available from the search button in either timer panel and from the command palette. Search a note, then type ^ to filter its inline tasks.'});v06Select(el,'taskFormat','Task format',{TASKS:'Tasks emoji',DATAVIEW:'Dataview'},'',true);v06LabelsEditor(el);
  }else if(activeSettings==='Logging'){
    v06Heading(el,'Where sessions are saved');v06Select(el,'logFile','Destination',{NONE:'None',DAILY:'Daily note',WEEKLY:'Weekly note',FILE:'Specific file'},'',true,true);if(plugin.getSettings().logFile==='FILE')v06Path(el,'logPath','Log file',()=>vault.getMarkdownFiles().map(f=>f.path),'Vault-relative Markdown path.',true);v06Select(el,'logLevel','Log sessions',{ALL:'All',WORK:'Focus only',BREAK:'Rest only'},'',true);v06Toggle(el,'logFocused','Prefer task note','If an associated task note exists, write there instead of the default destination.',true);v06Toggle(el,'dailyOverride','Custom daily location','Override Daily Notes / Periodic Notes settings.',false,true);if(config.dailyOverride){v06Path(el,'dailyFolder','Daily folder',folderPaths);v06Text(el,'dailyFormat','Daily filename format','Moment format, e.g. YYYY/MM/YYYY-MM-DD.');}v06Heading(el,'Display format');v06Select(el,'logStyle','Session format',{compact:'Compact timeline',simple:'Simple',minimal:'Minimal',verbose:'Verbose',table:'Table',custom:'Custom template',original:'Original / Templater'},'All marked styles export using the same exact metadata.',false,true);if(config.logStyle==='custom')v06Template(el);if(config.logStyle==='original'){v06Select(el,'logFormat','Original format',{SIMPLE:'Simple',VERBOSE:'Verbose',CUSTOM:'Templater'},'',true,true);if(plugin.getSettings().logFormat==='CUSTOM')v06Text(el,'logTemplate','Templater template','Requires Templater.',true);}v06Toggle(el,'showLogTask','Show note name in compact logs','Only the basename is displayed; the complete path and block ID stay in metadata.');v06Heading(el,'Sections and fallback');for(const [k,label] of [['daily','Daily note'],['weekly','Weekly note'],['file','Specific file'],['task','Task note']]){v06Select(el,k+'HeadingLevel',label+' heading level',HeadingPolicy.levels,'No heading appends to the note. Applies to imports and both timers. Prefer task note uses its own section settings.',false,true);if(HeadingPolicy.level(config[k+'HeadingLevel']))v06Text(el,k+'Heading',label+' heading title','Use a unique heading at the chosen level.');v06Command(el,'Move existing '+label.toLowerCase()+' logs','Preview',()=>moveHeadingDialog(k),'Optional: relocate existing marked sessions after changing the section.');}v06Toggle(el,'showLogComment','Show session comments','In compact, simple, minimal and table formats. Native comments are always stored; imported notes follow the import setting.');v06Path(el,'defaultTaskPath','Fallback task note',()=>vault.getMarkdownFiles().map(f=>f.path),'Used if no associated note exists.');v06Text(el,'defaultTaskName','Fallback task name');v06Heading(el,'Manage records');v06Command(el,'Reformat existing records','Preview',reformatDialog);v06Command(el,'Delete sessions safely','Manage',()=>openDeletion());v06Command(el,'Undo latest deletion','Restore',undoDeletion);
  }else if(activeSettings==='Data & backup'){
    v06Heading(el,'Backup');v06Toggle(el,'autoBackup','Automatic backup','Creates a history and metadata JSON backup while Obsidian is running.',false,true);v06Path(el,'backupFolder','Backup folder',folderPaths,'Keep this outside the Goodtime inbox.');v06Number(el,'backupHours','Backup interval (hours)',1,168);v06Toggle(el,'backupCsv','Also export Goodtime CSV');v06Command(el,'Create backup','Back up now',()=>run(()=>createBackup(true)),config.lastBackup?'Last backup: '+config.lastBackup:'No scheduled backup yet.');v06Command(el,'Recover missing metadata','Choose backup',restoreBackupDialog,'Merges missing index records after preview; does not overwrite existing entries or notes.');v06Command(el,'Export enriched history','Export',()=>plugin.app.commands.executeCommandById(plugin.manifest.id+':goodtime-export-history'));v06Heading(el,'Goodtime imports');v06Path(el,'folder','Inbox folder',folderPaths);v06Toggle(el,'auto','Automatic inbox scan','Only changed files are imported automatically.');v06Command(el,'Stop scanning','Stop',stopScan);v06Command(el,'Re-scan inbox manually','Scan',()=>scan(true),'Explicitly checks unchanged files again.');v06Toggle(el,'includeNotes','Preserve notes');v06Toggle(el,'includeArchived','Import archived sessions');v06Select(el,'durationUnit','Import duration unit',{minutes:'Minutes',seconds:'Seconds',milliseconds:'Milliseconds'});v06Text(el,'importTimezone','Import timezone','local or an explicit offset such as -03:00, for timestamps lacking an offset.');v06Command(el,'Import CSV / JSON','Import',()=>plugin.app.commands.executeCommandById(plugin.manifest.id+':goodtime-import'));v06Command(el,'Review excluded sessions','Manage',exclusionsDialog,`${Object.keys(exclusions).length} records blocked from re-import.`);v06Heading(el,'Android database');el.createEl('p',{text:'The included goodtime-db-gui.py remains the desktop SQLite merge utility. Your tested Room v9 restoration succeeded. No second synchronization engine is included.'});v06Heading(el,'Import history');for(const h of importHistory.slice(-10).reverse())el.createEl('p',{cls:'gt06-help',text:O.moment(h.at).format(config.timeFormat)+' · '+h.file+' · '+h.added+' new / '+h.skipped+' skipped / '+h.conflicts+' conflicts'});v06Heading(el,'Diagnostics');const diagnostics=()=>JSON.stringify({version:plugin.manifest.version,lastPath,pending:pending.length,indexEntries:Object.keys(index).length,exclusions:Object.keys(exclusions).length,events:debug},null,2);v06Command(el,'Diagnostics','Copy',()=>navigator.clipboard.writeText(diagnostics()));el.createEl('pre',{cls:'gt06-diagnostics',text:diagnostics()});
  }else if(activeSettings==='Dashboard'){
    v06Heading(el,'Defaults');v06Toggle(el,'dashboardTitle','Show dashboard title','',false,true);v06Text(el,'dashboardDateFormat','Dashboard date format','Moment format, e.g. MMM D, YYYY or YYYY-MM-DD.');v06Select(el,'dashboardPeriod','Default period',{day:'Daily',week:'Weekly',month:'Monthly',year:'Yearly',custom:'Custom'});v06Select(el,'dashboardChart','Default chart',{bar:'Bar',line:'Line',cumulative:'Cumulative',pie:'Pie / labels', 'pie-phases':'Pie / focus + rest',table:'Table'});v06Select(el,'dashboardMetric','Default metric',{both:'Focus + rest',focus:'Focus',rest:'Rest'});v06Number(el,'focusGoal','Daily focus goal (min)',1,1440);v06Heading(el,'Sections');v06Toggle(el,'showArchivedDashboard','Include archived sessions');v06Toggle(el,'dashboardHeatmap','Heatmap');v06Toggle(el,'dashboardHistory','Session history');v06Toggle(el,'dashboardTaskStats','Tasks and sources');v06Toggle(el,'dashboardHourly','Hourly distribution');v06Heading(el,'Session history columns','Choose visible fields. Drag column headers in the dashboard to change their order.');for(const [key,label] of [['ended','Date / time'],['type','Type'],['duration','Duration'],['task','Task'],['taskPath','Task note path'],['taskBlock','Task block ID'],['sessionRef','Session reference'],['label','Label'],['tag','Tag'],['source','Source'],['comment','Comment'],['interruptions','Interruptions'],['secondary','Secondary tasks'],['actions','Actions']]){const row=new O.Setting(el).setName(label);row.addToggle(t=>t.setValue((config.dashboardHistoryColumns||[]).includes(key)).onChange(v=>{config.dashboardHistoryColumns=DashboardColumnsPolicy.toggle(config.dashboardHistoryColumns,key,v);run(save);v06RefreshDashboards?.();}));}v06Command(el,'Focus dashboard','Open',()=>plugin.app.commands.executeCommandById(plugin.manifest.id+':goodtime-statistics'));
  }
};
let flow={mode:'idle',at:Date.now(),work:0,rest:0,budget:0,ratio:5},segmentStart=0,flowReminderSentFor=0,flowTask=null,flowSuspended=false,flowSegmentMs=0,flowSavedAt=0;const flowPath=O.normalizePath(plugin.manifest.dir+'/goodtime-flow-state.json');try{if(await vault.adapter.exists(flowPath)){const saved=JSON.parse(await vault.adapter.read(flowPath));if(['work','rest'].includes(saved.flow?.mode)&&Number.isFinite(saved.segmentMs)&&saved.segmentMs>=0){flow={...saved.flow,at:Date.now()};flowTask=saved.task;flowSegmentMs=saved.segmentMs;flowSavedAt=saved.savedAt||saved.flow.at;flowSuspended=true;event('Flow recovered','Suspended until resumed');}}}catch(e){event('Flow recovery error',e.message);}const saveFlow=()=>vault.adapter.write(flowPath,JSON.stringify({flow,task:flowTask,savedAt:flowSuspended?flowSavedAt:flow.at,segmentMs:flowSuspended?flowSegmentMs:flow.mode==='idle'?0:Math.max(0,flow.at-segmentStart)}));const fmt=ms=>{const n=Math.floor(ms/1000);return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':');};
const flowStatus=plugin.addStatusBarItem(),flowPanels=new Set();
const v06SVG=(parent,name,attrs)=>{const e=parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg',name);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));parent.appendChild(e);return e;};
const v06ButtonState=(b,icon,tip,active=false)=>{if(b.dataset.icon!==icon){O.setIcon(b,icon);b.dataset.icon=icon;}b.setAttribute('aria-label',tip);b.dataset.gtTip=tip;b.setAttribute('aria-pressed',String(active));b.classList.toggle('is-active',active);};
const paintFlow=()=>{
  const flowText=flow.mode==='idle'?'Flow: idle':`${flowSuspended?'Flow paused':flow.mode==='rest'?config.restName:config.workName} ${v06Time(flow.mode==='rest'?flow.budget:flow.work)}`;
  flowStatus.setText(flowText);
  for(const p of flowPanels){
    const mode=p.mode,isFlow=mode==='flow',m=v06ClockModel(mode,timer?.state,flow,flowSuspended,config);
    p.el.classList.toggle('gt06-compact',Boolean(config.compactUI));p.el.style.setProperty('--gt06-clock-size',(config.compactUI?config.compactClockSize:config.clockSize)+'px');p.el.style.setProperty('--gt06-digit-size',m.size+'px');p.el.style.setProperty('--gt06-clock-color',m.color);p.el.style.setProperty('--gt06-clock-font',m.font||'inherit');
    p.ring.style.display=m.ring?'':'none';p.clock.classList.toggle('gt06-no-ring',!m.ring);const weight={thin:3,normal:6,thick:10}[config.ringWeight]||6;p.track.setAttribute('stroke-width',String(weight));p.arc.setAttribute('stroke-width',String(weight));p.arc.setAttribute('stroke-dasharray',`${m.fraction*100} 100`);p.arc.setAttribute('stroke',m.color);p.digits.setText(config.hideSeconds?String(m.time).replace(/:(\d{2})$/,''):m.time);const iconMode=isFlow||config.sharedAppearance?config.timerIcons:config.pomoTimerIcons,digitWeight=isFlow||config.sharedAppearance?config.fontWeight:config.pomoFontWeight;p.digits.style.fontWeight=String(digitWeight||600);p.phase.empty();const phaseMode=isFlow?flow.mode:timer?.state?.mode==='BREAK'?'rest':'work',phaseIcon=phaseMode==='rest'?'☕':'🍅';if(iconMode==='emoji')p.phase.createSpan({text:phaseIcon+' '});else if(iconMode==='lucide')O.setIcon(p.phase,phaseMode==='rest'?'coffee':'target');p.phase.appendText(m.title);const faceType=isFlow||config.sharedAppearance?config.flowFace:config.pomoFace;p.clock.classList.toggle('gt06-rectangle-face',faceType==='rectangle');p.phase.disabled=isFlow?(flow.mode==='idle'||flowSuspended):(flow.mode!=='idle'||Number(timer?.state?.breakLen)===0);p.phase.setAttribute('aria-label',isFlow?'Switch focus / rest':'Switch work / break phase');const baseStatus=!isFlow&&!timer?.state?.inSession&&timer?.goodtimeHasPending?.()?'Other phase paused':m.state;let detailStatus=baseStatus;if(isFlow&&flow.mode==='work'&&config.flowGoal>0)detailStatus+=' · Goal '+humanDuration(config.flowGoal)+' · '+Math.min(100,Math.round(flow.work/(config.flowGoal*60000)*100))+'%';else if(!isFlow&&config.longBreakEnabled&&config.showLongBreakCounter&&timer?.state?.mode==='WORK'){const left=Math.max(0,Number(config.longBreakEvery||4)-Number(config.longBreakProgress||0));detailStatus+=' · '+left+' focus '+(left===1?'session':'sessions')+' until long break';}else if(!isFlow&&timer?.state?.goodtimeLongBreak)detailStatus='Long break · '+baseStatus;p.status.setText(detailStatus);
    p.adjustRow.hidden=false;p.adjustLabel.setText(isFlow?'Focus goal':'Session duration');p.secondary.hidden=!isFlow;p.secondaryLabel.setText(m.secondaryLabel);p.secondaryTime.setText(m.secondary);p.used.hidden=!isFlow||!config.showRestUsed;p.usedLabel.setText(config.restName+' used');p.usedTime.setText(m.used);
    if(p.extra){p.extra.hidden=!config.showTasks;p.extra.style.display=config.showTasks?'':'none';p.extra.classList.toggle('gt06-compact',Boolean(config.compactUI));}
    const nativeActive=Boolean(timer?.state?.inSession||timer?.goodtimeHasPending?.()),nativeRunning=Boolean(timer?.state?.running),working=flow.mode==='work'&&!flowSuspended;
    v06ButtonState(p.tasks,'list-checks',config.showTasks?'Hide tasks':'Show tasks',config.showTasks);p.tasks.disabled=!p.extra;
    v06ButtonState(p.finish,isFlow?'square':'rotate-ccw',isFlow?'Finish and save segment':'Reset Pomodoro');p.finish.disabled=isFlow?flow.mode==='idle':!nativeActive;
    v06ButtonState(p.play,isFlow?(working?'pause':'play'):(nativeRunning?'pause':'play'),isFlow?(flowSuspended?'Resume recovered timer':working?'Pause / rest':flow.mode==='rest'?'Resume focus':'Start focus'):(nativeRunning?'Pause':'Start / resume'));
    p.play.disabled=isFlow?nativeActive:flow.mode!=='idle';
    v06ButtonState(p.next,isFlow?'coffee':'skip-forward',isFlow?(flow.mode==='rest'?'Resume focus':'Switch to rest'):'Switch phase / preserve paused progress');p.next.disabled=isFlow?flow.mode==='idle'||flowSuspended:flow.mode!=='idle'||Number(timer?.state?.breakLen)===0;
    v06ButtonState(p.optionsButton,'settings-2',p.options.hidden?'Show options':'Hide options',!p.options.hidden);
    p.optionsButton.setAttribute('aria-expanded',String(!p.options.hidden));
    p.navPom.classList.toggle('mod-cta',!isFlow);p.navFlow.classList.toggle('mod-cta',isFlow);p.navPom.setAttribute('aria-pressed',String(!isFlow));p.navFlow.setAttribute('aria-pressed',String(isFlow));
    p.flowOptions.hidden=!isFlow;p.pomoOptions.hidden=isFlow;
    const frozen=isFlow?(flow.mode!=='idle'?flowTask:null):(timer?.state?.inSession?nativeTask:null),current=frozen||plugin.tracker?.task;const caption=(current?.path?v06NoteName(current.path):config.followNote&&plugin.tracker?.file?.path?v06NoteName(plugin.tracker.file.path):'No task note')+(current?.blockLink||current?.blockId?' · '+(current.description||current.name||'Selected task'):'');p.taskCaption.setText(caption+(frozen?' · Current segment':''));
  }
};
let autoSelectingFlow=false;const flowSwitch=next=>{if(next==='work'&&flow.mode!=='work'&&config.autoSelectProgress&&!taskService.selected.length&&taskService.noteMode!=='none'&&!autoSelectingFlow&&!timer?.state?.inSession){autoSelectingFlow=true;return taskService.chooseProgress().catch(e=>event('In-progress selection',e.message)).then(()=>{try{return flowSwitch(next);}finally{autoSelectingFlow=false;}});}const now=Date.now();if(flowSuspended){const mode=flow.mode==='work'?'WORK':'BREAK',duration=flowSegmentMs/60000,end=flowSavedAt,begin=end-flowSegmentMs,task=flowTask;if(duration>=1/60)run(()=>writeNative({mode,task,goodtimeCountPrimary:mode==='WORK',elapsed:duration*60000,duration,count:0,goodtimeSegment:{duration,begin,end,source:'Flow'}}));flowSuspended=false;flow.at=now;flow.mode=next;segmentStart=now;if(next==='work'){flowTask={...taskFor(plugin.tracker?.task||{}),goodtimeFrozen:true};flowReminderSentFor=0;}paintFlow();run(saveFlow);return;}if(flow.mode==='idle'){if(next!=='work')return;if(timer?.state?.inSession||timer?.goodtimeHasPending?.()){new O.Notice('Finish or reset the Pomodoro timer first.');return;}flow={mode:'work',at:now,work:0,rest:0,budget:0,ratio:Math.min(100,Math.max(1,Number(config.flowRatio)||5))};flowTask=taskFor({...DEFAULT_TASK,...plugin.tracker?.task,path:plugin.tracker?.task?.path||plugin.tracker?.file?.path||''});flowTask.goodtimeFrozen=true;segmentStart=now;paintFlow();run(saveFlow);return;}flow=advanceFlow(flow,now);if(next===flow.mode)return;const mode=flow.mode==='work'?'WORK':'BREAK',duration=(now-segmentStart)/60000,begin=segmentStart,task=flowTask;if(duration>=1/60)run(()=>writeNative({mode,task,goodtimeCountPrimary:mode==='WORK',elapsed:duration*60000,startTime:begin,duration,count:0,goodtimeSegment:{duration,begin,end:now,source:'Flow'}}));flow.mode=next;segmentStart=now;if(next==='work'){flowTask={...taskFor(plugin.tracker?.task||{}),goodtimeFrozen:true};flowReminderSentFor=0;}paintFlow();run(saveFlow);};
const v06PromptLabel=()=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h3',{text:'New session label'});let value='';new O.Setting(m.contentEl).addText(t=>t.setPlaceholder('e.g. Research').onChange(v=>value=v.trim())).addButton(b=>b.setButtonText('Use').setCta().onClick(()=>{if(!value||['__proto__','constructor','prototype'].includes(value))return new O.Notice('Enter a valid label');if(!Object.prototype.hasOwnProperty.call(config.labels,value))Object.defineProperty(config.labels,value,{value:{tag:'',name:'',path:'',color:config.accent},enumerable:true,writable:true,configurable:true});v06UseLabel(value);m.close();}));m.open();};
const setSessionComment=(value,source)=>{config.sessionComment=String(value).slice(0,4000);if(nativeTask&&timer?.state?.inSession)nativeTask.goodtimeComment=config.sessionComment;if(flowTask&&flow.mode!=='idle')flowTask.goodtimeComment=config.sessionComment;for(const p of flowPanels)if(p.comment&&p.comment!==source&&p.comment!==p.comment.ownerDocument.activeElement)p.comment.value=config.sessionComment;save().catch(console.warn);};
const getTaskHeading=path=>Object.prototype.hasOwnProperty.call(config.taskHeadingOverrides||{},path)?config.taskHeadingOverrides[path]:undefined;
const previousTaskHeadings=new Map();const setTaskHeading=(path,value)=>{if(!previousTaskHeadings.has(path)){const old=getTaskHeading(path);previousTaskHeadings.set(path,old===undefined?HeadingPolicy.target(config.taskHeading,config.taskHeadingLevel):old);}if(!config.taskHeadingOverrides||typeof config.taskHeadingOverrides!=='object')config.taskHeadingOverrides={};if(value===undefined)delete config.taskHeadingOverrides[path];else Object.defineProperty(config.taskHeadingOverrides,path,{value,enumerable:true,writable:true,configurable:true});if(nativeTask?.path===path)nativeTask.goodtimeHeading=value;if(flowTask?.path===path)flowTask.goodtimeHeading=value;run(save);for(const p of flowPanels)p.taskPanel?.refresh();};
const reportTaskError=e=>{event('Task action',e.message);new O.Notice(e.message,7000);};
const v07LinkDialog=()=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h3',{text:'Select inline task'});const input=m.contentEl.createEl('input',{attr:{type:'search',placeholder:'Search note, then type ^ to choose a task','aria-label':'Search Markdown notes or inline tasks',role:'combobox','aria-autocomplete':'list','aria-expanded':'true'}}),results=m.contentEl.createDiv({cls:'gt07-task-search-results'});results.setAttribute('role','listbox');let generation=0;const draw=async()=>{const g=++generation,[name,...blocks]=input.value.split('^'),query=blocks.join('^').toLowerCase();results.empty();const files=vault.getMarkdownFiles().filter(f=>f.path.toLowerCase().includes(name.trim().toLowerCase())).slice(0,50);if(!blocks.length){for(const f of files){const b=results.createEl('button',{text:f.path,attr:{type:'button',role:'option'}});b.onclick=()=>{input.value=f.path+'^';draw().catch(reportTaskError);};}return;}for(const f of files){const tasks=await taskService.tasksFor(f);if(g!==generation)return;for(const t of tasks.filter(t=>String(t.name+' '+t.blockLink).toLowerCase().includes(query)).slice(0,100)){const b=results.createEl('button',{text:f.basename+' · '+(t.name||t.description),attr:{type:'button',role:'option'}});b.onclick=()=>taskService.choose(t,'primary').then(t=>{taskService.pin(f,true);m.close();}).catch(reportTaskError);}}};input.oninput=()=>draw().catch(reportTaskError);input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){const opts=Array.from(results.querySelectorAll('[role=option]'));if(opts.length){e.preventDefault();const current=opts.indexOf(results.ownerDocument.activeElement),next=Math.max(0,Math.min(opts.length-1,current+(e.key==='ArrowDown'?1:-1)));opts[next]?.focus();}}});m.open();draw().catch(reportTaskError);};
const ensureV080Styles=()=>{if(document.getElementById('goodtime-v080-runtime-style'))return;const style=document.createElement('style');style.id='goodtime-v080-runtime-style';style.textContent=`
.gt06-clock-face{box-sizing:border-box;min-width:0;padding:12px 18px;}
.gt06-clock-digits{box-sizing:border-box;display:inline-block;min-width:5.2ch;padding:.12em .22em;line-height:1.12;letter-spacing:-.035em;font-weight:var(--gt06-digit-weight,600);font-variant-numeric:tabular-nums;}
.gt06-clock.gt06-no-ring .gt06-clock-face{padding:18px 22px;}
.gt06-clock.gt06-rectangle-face .gt06-clock-face{border:1px solid var(--background-modifier-border);border-radius:12px;background:var(--background-secondary);padding:18px 24px;min-width:8.5em;}
.gt06-clock.gt06-rectangle-face .gt06-clock-digits{min-width:6ch;}
.gt06-adjust-row{display:flex;justify-content:center;align-items:center;gap:12px;margin:4px 0 8px;}
.gt06-adjust-row button{min-width:42px;padding:5px 10px;border:1px solid var(--background-modifier-border);border-radius:8px;background:var(--background-secondary);}
.gt06-dashboard-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));column-gap:10px;align-items:start;}
.gt06-dashboard-period-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;grid-column:1/-1;}
.gt06-dashboard-period-row button{margin:0;}
.gt06-history th[draggable=true]{cursor:grab;user-select:none;}
.gt06-history th.gt06-dragging{opacity:.45;}
.gt07-task-search-results{display:grid;gap:4px;max-height:42vh;overflow:auto;padding:4px;border:1px solid var(--background-modifier-border);border-radius:8px;background:var(--background-secondary);}
.gt07-task-search-results button{text-align:left;white-space:normal;padding:7px 9px;border-radius:6px;}
.gt07-task-search-results button:hover{background:var(--background-modifier-hover);}
` ;document.head.appendChild(style);};
const mountFlow=(el,view,extra)=>{ensureV080Styles();
  el.classList.add('gt06-timer');const nav=el.createDiv({cls:'gt06-mode'}),navPom=nav.createEl('button',{text:'Pomodoro'}),navFlow=nav.createEl('button',{text:'Flow'});navPom.onclick=()=>selectMode('pomodoro');navFlow.onclick=()=>selectMode('flow');
  const clock=el.createDiv({cls:'gt06-clock'}),ring=v06SVG(clock,'svg',{viewBox:'0 0 200 200',preserveAspectRatio:'xMidYMid meet','aria-hidden':'true',class:'gt06-ring'});
  const adjustRow=el.createDiv({cls:'gt06-adjust-row'}),minus=adjustRow.createEl('button',{text:'−5',attr:{type:'button','aria-label':'Subtract five minutes'}}),adjustLabel=adjustRow.createEl('small',{text:'Adjust duration / goal'}),plus=adjustRow.createEl('button',{text:'+5',attr:{type:'button','aria-label':'Add five minutes'}});
  const track=v06SVG(ring,'circle',{cx:100,cy:100,r:91,fill:'none',stroke:'currentColor','stroke-opacity':.13,'stroke-width':6});
  const arc=v06SVG(ring,'circle',{cx:100,cy:100,r:91,pathLength:100,fill:'none',stroke:config.accent,'stroke-width':6,'stroke-linecap':'round',transform:'rotate(-90 100 100)','stroke-dasharray':'100 100'});
  const face=clock.createDiv({cls:'gt06-clock-face'}),phase=face.createEl('button',{cls:'gt06-clock-phase gt07-phase-button',attr:{type:'button','aria-label':'Switch work or break phase'}}),digits=face.createDiv({cls:'gt06-clock-digits'}),status=face.createDiv({cls:'gt06-clock-status'});
  const secondary=el.createDiv({cls:'gt06-statline'}),secondaryLabel=secondary.createSpan(),secondaryTime=secondary.createSpan({cls:'gt06-stat-value'}),used=el.createDiv({cls:'gt06-statline'}),usedLabel=used.createSpan(),usedTime=used.createSpan({cls:'gt06-stat-value'});
  phase.onclick=()=>{if(p.mode==='pomodoro'){if(flow.mode==='idle')timer.toggleMode();}else if(flow.mode!=='idle'&&!flowSuspended)flowSwitch(flow.mode==='work'?'rest':'work');paintFlow();};const toolbar=el.createDiv({cls:'gt06-toolbar'});const p={el,mode:config.timerMode,navPom,navFlow,clock,ring,track,arc,phase,digits,status,secondary,secondaryLabel,secondaryTime,used,usedLabel,usedTime,extra,adjustRow,minus,plus,adjustLabel};
  const editTarget=()=>{const modal=new O.Modal(plugin.app),input=modal.contentEl.createEl('input',{attr:{type:'number',min:'1',max:'1440',step:'1'}});input.value=String(p.mode==='flow'?config.flowGoal:timer?.state?.duration||plugin.getSettings().workLen);modal.contentEl.createEl('p',{text:p.mode==='flow'?'Set a focus goal in minutes. This does not alter accumulated or logged time.':'Set the duration for this Pomodoro or rest session.'});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText('Apply').setCta().onClick(()=>{const v=Number(input.value);if(!Number.isInteger(v)||v<1||v>1440)return new O.Notice('Enter a whole number between 1 and 1440');if(p.mode==='flow'){config.flowGoal=v;run(save);}else if(timer.state.inSession){timer.goodtimeOneShotDuration=null;timer.update(st=>({...st,duration:v,count:v*60000}));}else{timer.goodtimeOneShotDuration=v;timer.update(st=>({...st,duration:v,count:v*60000,elapsed:0}));}modal.close();paintFlow();}));modal.open();input.focus();};
  p.digits.setAttribute('role','button');p.digits.setAttribute('tabindex','0');p.digits.setAttribute('aria-label','Edit current timer duration or focus goal');p.digits.title='Click to edit duration / goal';p.digits.onclick=editTarget;p.digits.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();editTarget();}};
  const adjust=delta=>{if(p.mode==='flow'){config.flowGoal=Math.max(1,Math.min(1440,(Number(config.flowGoal)||25)+delta));run(save);}else{const current=Math.max(1,Number(timer.state.duration)||25),next=Math.max(1,Math.min(1440,current+delta));if(timer.state.inSession){timer.goodtimeOneShotDuration=null;timer.update(st=>({...st,duration:next,count:next*60000}));}else{timer.goodtimeOneShotDuration=next;timer.update(st=>({...st,duration:next,count:next*60000,elapsed:0}));}}paintFlow();};minus.onclick=()=>adjust(-5);plus.onclick=()=>adjust(5);
  p.tasks=v06IconButton(toolbar,'list-checks','Show / hide tasks',()=>{config.showTasks=!config.showTasks;run(save);paintFlow();});
  p.finish=v06IconButton(toolbar,'square','Finish / reset',()=>{if(p.mode==='flow')flowSwitch('idle');else timer.reset();paintFlow();});
  p.play=v06IconButton(toolbar,'play','Start / pause',()=>{if(p.mode==='flow'){if(flowSuspended)flowSwitch(flow.mode);else flowSwitch(flow.mode==='work'?'rest':'work');}else timer.toggleTimer();paintFlow();});
  p.next=v06IconButton(toolbar,'skip-forward','Next phase',()=>{if(p.mode==='flow')flowSwitch(flow.mode==='rest'?'work':'rest');else timer.toggleMode();paintFlow();});
  v06IconButton(toolbar,'search','Select inline task',v07LinkDialog);p.dashboard=v06IconButton(toolbar,'bar-chart-3','Dashboard',()=>plugin.app.commands.executeCommandById(plugin.manifest.id+':goodtime-statistics'));
  p.optionsButton=v06IconButton(toolbar,'settings-2','Timer options',()=>{p.options.hidden=!p.options.hidden;paintFlow();});
  const session=el.createDiv({cls:'gt06-session'});const labelRow=session.createDiv({cls:'gt06-inline'});labelRow.createSpan({text:'Label'});const label=labelRow.createEl('select',{attr:{'aria-label':'Session label'}});label.onchange=()=>v06UseLabel(label.value);v06IconButton(labelRow,'plus','New label',v06PromptLabel);
  const taskCaption=session.createDiv({cls:'gt06-task-caption'});p.taskCaption=taskCaption;const commentRow=session.createDiv({cls:'gt07-comment-row'});const comment=commentRow.createEl('textarea',{attr:{rows:'1',placeholder:'Session comment (optional)','aria-label':'Session comment'}});comment.value=config.sessionComment||'';comment.maxLength=4000;comment.title='Saved with the current segment; clear before the next session if needed.';p.comment=comment;comment.onchange=()=>setSessionComment(comment.value,comment);comment.oninput=()=>{config.sessionComment=comment.value.slice(0,4000);if(nativeTask&&timer?.state?.inSession)nativeTask.goodtimeComment=config.sessionComment;if(flowTask&&flow.mode!=='idle')flowTask.goodtimeComment=config.sessionComment;};v06IconButton(commentRow,'x','Clear session comment',()=>{comment.value='';setSessionComment('',comment);});
  const options=el.createDiv({cls:'gt06-quick-options'});options.hidden=true;p.options=options;
  const profileRow=options.createDiv({cls:'gt06-inline'});profileRow.createSpan({text:'Profile'});const profile=profileRow.createEl('select',{attr:{'aria-label':'Timer profile'}});profile.onchange=()=>{if(profile.value)applyProfile(profile.value);profile.value='';};
  const pomoOptions=options.createDiv(),flowOptions=options.createDiv();p.pomoOptions=pomoOptions;p.flowOptions=flowOptions;
  const num=(host,caption,read,write,min,max,step=1)=>{const row=host.createDiv({cls:'gt06-inline'});row.createSpan({text:caption});const n=row.createEl('input',{attr:{type:'number',min:String(min),max:String(max),step:String(step),'aria-label':caption}});n.value=String(read());n.addEventListener('change',()=>{const v=Number(n.value);if(n.value.trim()&&Number.isFinite(v)&&v>=min&&v<=max&&(step!==1||Number.isInteger(v))){write(v);paintFlow();}else{n.value=String(read());new O.Notice('Invalid timer value');}});return {input:n,read};};
  const opt=(host,caption,read,write)=>{const row=host.createDiv({cls:'gt06-inline'});row.createSpan({text:caption});const n=row.createEl('input',{attr:{type:'checkbox','aria-label':caption}});n.checked=!!read();n.onchange=()=>{write(n.checked);paintFlow();};return {input:n,read,check:true};};
  const bindings=[num(pomoOptions,config.workName+' (min)',()=>plugin.getSettings().workLen,v=>v06SetNative('workLen',v),1,1440),num(pomoOptions,config.restName+' (min)',()=>plugin.getSettings().breakLen,v=>v06SetNative('breakLen',v),0,1440),opt(pomoOptions,'Auto rest',()=>config.autoStartBreak,v=>v06SetConfig('autoStartBreak',v)),opt(pomoOptions,'Auto focus',()=>config.autoStartFocus,v=>v06SetConfig('autoStartFocus',v)),opt(pomoOptions,'Continue after zero',()=>plugin.getSettings().continueAfterZero,v=>v06SetNative('continueAfterZero',v)),num(flowOptions,'Ratio',()=>config.flowRatio,v=>v06SetConfig('flowRatio',v),1,100,.1),opt(flowOptions,'Show rest used',()=>config.showRestUsed,v=>v06SetConfig('showRestUsed',v)),opt(options,'Follow note',()=>config.followNote,v=>v06SetConfig('followNote',v)),opt(options,'Prefer task note',()=>plugin.getSettings().logFocused,v=>v06SetNative('logFocused',v))];
  const truncateRow=pomoOptions.createDiv({cls:'gt06-inline'});const truncate=truncateRow.createEl('button',{text:'Finish early & advance',attr:{type:'button'}});truncate.onclick=()=>{if(!timer.goodtimeFinishEarly(true))new O.Notice('Start a Pomodoro first.');paintFlow();};
  const manual=options.createDiv({cls:'gt06-inline'});manual.createSpan({text:'Tag'});const tag=manual.createEl('input',{attr:{type:'text','aria-label':'Manual session tag'}});tag.value=config.defaultTag;tag.onchange=()=>v06SetConfig('defaultTag',tag.value.trim());
  const refill=()=>{label.empty();label.createEl('option',{text:'No label',attr:{value:''}});for(const n of v06LabelNames())label.createEl('option',{text:n,attr:{value:n}});label.value=config.defaultLabel||'';profile.empty();profile.createEl('option',{text:'Choose profile',attr:{value:''}});for(const n of Object.keys(config.profiles||{}))profile.createEl('option',{text:n,attr:{value:n}});manual.hidden=config.tagMode!=='manual';tag.value=config.defaultTag||'';for(const b of bindings){if(b.input===b.input.ownerDocument.activeElement)continue;if(b.check)b.input.checked=!!b.read();else b.input.value=String(b.read());}};
  p.refill=refill;refill();const taskHost=el.createDiv({cls:'gt06-task-panel'});p.extra=taskHost;p.taskPanel=createTaskPanel(taskHost,taskService,plugin,O,{getHeading:getTaskHeading,setHeading:setTaskHeading,moveHeading:path=>moveHeadingDialog('task',path,previousTaskHeadings.get(path)),error:reportTaskError});flowPanels.add(p);paintFlow();return p;
};
const applyProfile=name=>{
  const p=Object.prototype.hasOwnProperty.call(config.profiles||{},name)?config.profiles[name]:null;
  if(!p)return false;if(flow.mode!=='idle'||timer?.state?.inSession||timer?.goodtimeHasPending?.()){new O.Notice('Finish active timers before applying a profile.');return false;}
  const work=Number(p.workLen),rest=Number(p.shortBreakLen??p.breakLen),long=Number(p.longBreakLen??config.longBreakLen),every=Number(p.longBreakEvery??config.longBreakEvery),ratio=Number(p.flowRatio);if(!Number.isFinite(work)||!Number.isFinite(rest)||!Number.isFinite(long)||!Number.isFinite(every)||!Number.isFinite(ratio)||work<1||work>1440||rest<0||rest>1440||long<1||long>1440||!Number.isInteger(every)||every<1||every>20||ratio<1||ratio>100){new O.Notice('Invalid profile');return false;}
  config.longBreakEnabled=!!p.longBreakEnabled;config.showLongBreakCounter=!!p.showLongBreakCounter;config.shortBreakLen=rest;config.longBreakLen=long;config.longBreakEvery=every;config.longBreakProgress=0;const st={workLen:work,breakLen:config.longBreakEnabled?rest:Number(p.breakLen??rest)};if(typeof p.autoStartBreak==='boolean'||typeof p.autostart==='boolean')config.autoStartBreak=p.autoStartBreak??p.autostart;if(typeof p.autoStartFocus==='boolean'||typeof p.autostart==='boolean')config.autoStartFocus=p.autoStartFocus??p.autostart;if(typeof p.continueAfterZero==='boolean')st.continueAfterZero=p.continueAfterZero;tab.updateSettings(st);if(timer&&!timer.state.inSession){timer.update(v=>{const duration=v.mode==='BREAK'?st.breakLen:work;return {...v,goodtimeLongBreak:false,breakLen:st.breakLen,duration,count:duration*60000,elapsed:0};});}
  Object.assign(config,{flowRatio:ratio,defaultLabel:p.label||'',defaultTag:p.tag||'',tagMode:['mapped','manual','none'].includes(p.tagMode)?p.tagMode:p.tag?'manual':'mapped'});
  if(['pomodoro','flow'].includes(p.mode))selectMode(p.mode);run(save);v06RefreshViews();new O.Notice('Profile applied: '+name);return true;
};
const selectMode=(mode)=>{config.timerMode=mode;run(save);for(const leaf of plugin.app.workspace?.getLeavesOfType(typeof VIEW_TYPE_TIMER!=='undefined'?VIEW_TYPE_TIMER:'timer-view')||[])leaf.view.goodtimeMode?.(mode);};
if(typeof TimerView!=='undefined'){
  const originalOpen=TimerView.prototype.onOpen,originalClose=TimerView.prototype.onClose;
  const decorate=function(){
    if(this.plugin!==plugin||this.goodtimePanel)return;
    const el=this.contentEl,originalNodes=Array.from(el.childNodes),wrapper=el.createDiv({cls:'gt06-original'});
    for(const node of originalNodes)wrapper.appendChild(node);
    // Keep the original task component/store, but replace the inconsistent clock and toolbar.
    wrapper.hidden=true;wrapper.style.display='none';
    const host=el.createDiv();this.goodtimePanel=mountFlow(host,this,null);this.goodtimeNormal=wrapper;
    this.goodtimeRefreshSession=()=>this.goodtimePanel?.refill();
    this.goodtimeMode=mode=>{if(this.goodtimePanel){this.goodtimePanel.mode=mode;this.goodtimePanel.refill();paintFlow();}};
    this.goodtimeMode(config.timerMode==='flow'?'flow':'pomodoro');
  };
  TimerView.prototype.onOpen=async function(){await originalOpen.call(this);decorate.call(this);};
  for(const leaf of plugin.app.workspace.getLeavesOfType(VIEW_TYPE_TIMER))if(leaf.view.component)decorate.call(leaf.view);
  TimerView.prototype.onClose=async function(){this.goodtimePanel?.taskPanel?.dispose();flowPanels.delete(this.goodtimePanel);this.goodtimePanel=null;this.goodtimeMode=null;this.goodtimeNormal=null;this.goodtimeRefreshSession=null;await originalClose.call(this);this.contentEl.empty();};
  plugin.register?.(()=>{for(const p of flowPanels)p.taskPanel?.dispose();flowPanels.clear();TimerView.prototype.onOpen=originalOpen;TimerView.prototype.onClose=originalClose;});
}
const showFlow=async()=>{selectMode('flow');if(!plugin.app.workspace)return;const existing=plugin.app.workspace.getLeavesOfType(VIEW_TYPE_TIMER)[0];if(existing)await plugin.app.workspace.revealLeaf(existing);else await plugin.activateView();};flowStatus.onclick=showFlow;paintFlow();plugin.registerInterval(window.setInterval(()=>{if(flow.mode!=='idle'&&!flowSuspended){const before=flow.budget;flow=advanceFlow(flow,Date.now());if(flow.mode==='rest'&&before>0&&flow.budget===0){new O.Notice('Flow: rest budget exhausted');if(plugin.getSettings().notificationSound)try{timer?.playAudio();}catch(e){console.warn(e);}}}paintFlow();},250));for(const [id,name,cb] of [['flow-open','Open Flow Timer',showFlow],['flow-start','Flow: Start / resume',()=>flowSwitch('work')],['flow-pause','Flow: Pause / rest',()=>flowSwitch('rest')],['flow-finish','Flow: Finish',()=>flowSwitch('idle')]])plugin.addCommand({id,name,callback:cb});
plugin.addCommand({id:'goodtime-last-log',name:'Open last saved session log',callback:()=>{const file=vault.getAbstractFileByPath(lastPath);if(lastPath&&file instanceof O.TFile)plugin.app.workspace.getLeaf(false).openFile(file);else new O.Notice('No known saved session log.');}});
plugin.addCommand({id:'goodtime-compact',name:'Goodtime: Compact existing imported log spacing',callback:()=>{const modal=new O.Modal(plugin.app);modal.contentEl.createEl('p',{text:'Remove blank lines only between adjacent Goodtime-marked records throughout the vault? Back up notes first.'});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText('Compact').onClick(()=>{modal.close();run(async()=>{let count=0;for(const f of vault.getMarkdownFiles()){const old=await vault.read(f);if(compactLog(old)!==old){await vault.process(f,compactLog);count++;}}new O.Notice('Compacted '+count+' notes');});})).addButton(b=>b.setButtonText('Cancel').onClick(()=>modal.close()));modal.open();}});
// Task commands use the same task service and frozen session snapshots in both modes.
const quickStartTask=async(editor,view)=>{
  const candidate=await taskService.fromEditor(editor,view),task=await taskService.choose(candidate,'primary');taskService.pin(vault.getAbstractFileByPath(task.path),true);const same=frozen=>frozen?.path===task.path&&TaskPolicy.id(frozen.blockLink||frozen.blockId)===TaskPolicy.id(task.blockLink);
  if(config.timerMode==='flow'){
    if(timer?.state?.inSession){if(!timer.goodtimeFinishEarly(false))timer.reset();}else if(timer?.goodtimeHasPending?.())timer.goodtimeCommitPending();
    if(flow.mode==='work'&&!flowSuspended&&same(flowTask)){paintFlow();return;}
    if(flow.mode==='work'&&!flowSuspended){const now=Date.now();flow=advanceFlow(flow,now);const duration=(now-segmentStart)/60000,previous=flowTask,begin=segmentStart;if(duration>=1/60)run(()=>writeNative({mode:'WORK',task:previous,goodtimeCountPrimary:true,elapsed:duration*60000,duration,count:0,goodtimeSegment:{duration,begin,end:now,source:'Flow'}}));segmentStart=now;flowTask={...taskFor(task),goodtimeFrozen:true};run(saveFlow);}
    else flowSwitch('work');
  }else{
    if(flow.mode!=='idle')flowSwitch('idle');if(timer.goodtimeHasPending?.())timer.goodtimeCommitPending();if(timer.state.inSession&&timer.state.mode==='WORK'&&same(nativeTask)){if(!timer.state.running)timer.start();paintFlow();return;}if(timer.state.inSession&&!timer.goodtimeFinishEarly(false))timer.reset();if(timer.state.mode!=='WORK')timer.toggleMode();timer.start();
  }
  paintFlow();new O.Notice('Tracking '+(task.name||task.description));
};
plugin.addCommand({id:'quick-start-selected-task',name:'Quick Start Selected Task',editorCallback:(editor,view)=>{quickStartTask(editor,view).catch(reportTaskError);}});
plugin.addCommand({id:'goodtime-select-inline-task',name:'Select inline task under cursor',editorCallback:(editor,view)=>{taskService.fromEditor(editor,view).then(t=>taskService.choose(t,'primary')).catch(reportTaskError);}});
plugin.addCommand({id:'goodtime-select-in-progress',name:'Select in-progress tasks in current note',callback:()=>{taskService.chooseProgress().then(v=>new O.Notice(v?'In-progress tasks selected':'No unselected in-progress tasks in this note')).catch(reportTaskError);}});
plugin.addCommand({id:'goodtime-select-task-link',name:'Select task by block link',callback:v07LinkDialog});
plugin.addCommand({id:'goodtime-finish-early',name:'Pomodoro: Finish current phase early',callback:()=>{if(!timer.goodtimeFinishEarly(true))new O.Notice('No active Pomodoro to finish.');paintFlow();}});
const dashboardType='goodtime-focus-dashboard';class Dashboard extends O.ItemView{getViewType(){return dashboardType;}getDisplayText(){return 'Focus dashboard';}getIcon(){return 'bar-chart-3';}async onOpen(){await drawDashboard(this);}}const drawDashboard=async dashboard=>{const rows=await collect(),el=dashboard.contentEl;el.empty();el.classList.add('gt06-dashboard');el.classList.toggle('gt06-compact',!!config.compactUI);el.style.overflow='auto';if(config.dashboardTitle)el.createEl('h2',{text:'Focus dashboard'});let period=config.dashboardPeriod||'week',source='all',offset=0,chartType=config.dashboardChart||'bar',metric=config.dashboardMetric||'both',customStart=config.dashboardStart||O.moment().subtract(6,'days').format('YYYY-MM-DD'),customEnd=config.dashboardEnd||O.moment().format('YYYY-MM-DD'),labelFilter='all',taskFilter='all';const controls=el.createDiv({cls:'gt06-dashboard-controls'}),body=el.createDiv({cls:'gt06-dashboard-body'});const draw=()=>{body.empty();body.style.cssText=`display:grid;gap:${config.compactUI?'5':'12'}px`;const now=logicalMoment(Date.now(),config),weekStart=d=>d.clone().startOf('day').subtract((d.day()-Number(config.weekStart)+7)%7,'days'),start=period==='custom'?O.moment(customStart,'YYYY-MM-DD',true).startOf('day'):(period==='week'?weekStart(now):now.clone().startOf(period)).subtract(offset,period),end=period==='custom'?O.moment(customEnd,'YYYY-MM-DD',true).startOf('day').add(1,'day'):start.clone().add(1,period);if(!start.isValid()||!end.isValid()||end.valueOf()<=start.valueOf()||end.diff(start,'days')>3660){body.createEl('p',{text:'Choose a valid date range (up to 10 years).'});return;}const previousStart=period==='custom'?start.clone().subtract(end.diff(start,'days'),'days'):start.clone().subtract(1,period);const taskKey=v06TaskKey;const available=rows.filter(r=>(config.showArchivedDashboard||!r.is_archived)&&(source==='all'||(r.source||'Unknown (older marker)')===source)&&(labelFilter==='all'||(r.label||'Uncategorized')===labelFilter)&&(taskFilter==='all'||taskKey(r)===taskFilter));const current=available.filter(r=>logicalMoment(r.end,config).startOf('day').valueOf()>=start.valueOf()&&logicalMoment(r.end,config).startOf('day').valueOf()<end.valueOf()),t=analytics(current,config),previous=analytics(available.filter(r=>logicalMoment(r.end,config).startOf('day').valueOf()>=previousStart.valueOf()&&logicalMoment(r.end,config).startOf('day').valueOf()<start.valueOf()),config);body.createEl('h3',{text:period==='day'?start.format(config.dashboardDateFormat):start.format(config.dashboardDateFormat)+' – '+end.clone().subtract(1,'day').format(config.dashboardDateFormat)});const mins=n=>(n<0?'-':'')+humanDuration(Math.abs(n)),grid=body.createDiv();grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px';for(const [name,value] of [[config.workName,mins(t.focus)],[config.restName,mins(t.rest)],['Work sessions',String(t.workCount)],['Focus vs prior period',(t.focus-previous.focus>=0?'+':'')+mins(t.focus-previous.focus)],['Interruption time (minutes)',String(t.interruptions)],['Goodtime interruption minutes / focus hour',t.knownFocus?(t.knownInterruptions*60/t.knownFocus).toFixed(2):'N/A']]){const c=grid.createDiv();c.style.cssText='padding:10px;border:1px solid var(--background-modifier-border);border-radius:8px';c.createEl('small',{text:name});c.createEl('h3',{text:value});}body.createEl('small',{text:'Interruption rate uses imported Goodtime focus time; native sessions do not track interruptions. Sessions use their local end time and configured day boundary.'});const bars=(title,entries)=>{body.createEl('h3',{text:title});if(!entries.length)body.createEl('p',{text:'No sessions'});const max=Math.max(1,...entries.map(x=>x[1].focus+x[1].rest));for(const [label,v] of entries){body.createEl('div',{text:`${label} — ${mins(v.focus)} focus · ${mins(v.rest)} rest · ${v.count} work sessions · ${v.interruptions} interruption minutes`});const track=body.createDiv();track.style.cssText='height:10px;display:flex;background:var(--background-modifier-border);border-radius:4px;overflow:hidden';for(const [k,color] of [['focus',config.accent],['rest',config.restColor]]){const bar=track.createDiv();bar.style.width=(v[k]/max*100)+'%';bar.style.backgroundColor=color;}}};const span=end.diff(start,'days'),unit=period==='year'?'month':period==='day'?'hour':period==='custom'&&span>90?'week':'day',buckets=period==='year'?12:period==='day'?Math.min(25,Math.max(23,end.diff(start,'hours'))):unit==='week'?Math.ceil(span/7):Math.max(1,span);const series=Array.from({length:buckets},(_,i)=>{const at=start.clone().add(i,unit),until=at.clone().add(1,unit),boundary=m=>m.clone().hour(Math.floor(dayStartMinutes(config.dayStartTime)/60)).minute(dayStartMinutes(config.dayStartTime)%60),a=analytics(current.filter(r=>unit==='hour'?Date.parse(r.end)>=boundary(start).add(i,'hours').valueOf()&&Date.parse(r.end)<boundary(start).add(i+1,'hours').valueOf():logicalMoment(r.end,config).startOf('day').valueOf()>=at.valueOf()&&logicalMoment(r.end,config).startOf('day').valueOf()<until.valueOf()),config);return [(unit==='hour'?boundary(start).add(i,'hours'):at).format(unit==='month'?'MMM':unit==='hour'?config.timeOnlyFormat:unit==='day'?config.dashboardDateFormat:'MMM D'),a];});if(chartType==='cumulative'){let a=0,b=0;for(const x of series){a+=x[1].focus;b+=x[1].rest;x[1]={...x[1],focus:a,rest:b};}}const labelGroups=new Map();for(const r of current){const name=r.label||'Uncategorized',v=labelGroups.get(name)||{focus:0,rest:0,count:0,interruptions:0};v[r.is_break?'rest':'focus']+=r.duration;labelGroups.set(name,v);}drawChart(body,series,chartType==='pie-phases'?[[config.workName,{focus:t.focus,rest:0}],[config.restName,{focus:0,rest:t.rest}]]:[...labelGroups],chartType==='cumulative'?'line':chartType==='pie-phases'?'pie':chartType,chartType==='pie-phases'?'both':metric,config);body.createEl('small',{text:'Daily focus goal: '+humanDuration(Number(config.focusGoal)||120)+' · '+Math.round(t.focus/Math.max(1,end.diff(start,'days'))/(Number(config.focusGoal)||120)*100)+'% of period target'});if(config.dashboardTaskStats){bars('Per task / label',[...t.tasks].sort((a,b)=>b[1].focus-a[1].focus).map(([k,v])=>[v06TaskCaption(k,current),v]));bars('By source',[...t.sources]);}if(config.dashboardHourly){body.createEl('h3',{text:'Hourly distribution · session end times'});const hourly=Array.from({length:24},(_,h)=>[String(h).padStart(2,'0')+':00',analytics(current.filter(r=>new Date(r.end).getHours()===h))]);drawChart(body,hourly,[],'bar',metric,config);}if(config.dashboardHeatmap){body.createEl('h3',{text:'Focus heatmap · last 26 weeks'});const all=analytics(available,config),heat=body.createDiv();heat.style.cssText='display:grid;grid-template-rows:repeat(7,12px);grid-auto-flow:column;grid-auto-columns:12px;gap:3px;overflow-x:auto;padding-bottom:5px';const first=weekStart(now).subtract(25,'weeks');for(let i=0;i<182;i++){const day=first.clone().add(i,'days'),v=all.days.get(day.format('YYYY-MM-DD'))?.focus||0,cell=heat.createDiv();cell.style.cssText='border-radius:2px;background:var(--background-modifier-border)';if(v){cell.style.backgroundColor=config.accent;cell.style.opacity=String(Math.min(1,.25+v/240));}const tip=day.format(config.dashboardDateFormat)+': '+mins(v);cell.setAttribute('aria-label',tip);cell.title=tip;/* Do not set data-gt-tip here: it triggers a second delayed hover tooltip in addition to title. */}body.createEl('small',{text:'Rows follow the configured first day of week; darker cells indicate more focus (up to 4 hours).'});}if(config.dashboardHistory){
  body.createEl('h3',{text:'Combined session history'});const wrap=body.createDiv({cls:'gt06-history-scroll'}),table=wrap.createEl('table',{cls:'gt06-history'}),header=table.createEl('tr');
  const allColumns=[['ended','Date / time'],['type','Type'],['duration','Duration'],['task','Task'],['taskPath','Task note path'],['taskBlock','Task block ID'],['sessionRef','Session reference'],['label','Label'],['tag','Tag'],['source','Source'],['comment','Comment'],['interruptions','Interruptions'],['secondary','Secondary tasks'],['actions','Actions']];
  let columns=DashboardColumnsPolicy.normalize(config.dashboardHistoryColumns).filter(k=>allColumns.some(x=>x[0]===k));if(!columns.length){wrap.createEl('p',{text:'No history columns selected. Enable fields in Settings → Dashboard.'});}
  // Drag ordering is persisted as stable column keys, never DOM indexes.
  let dragKey='';const reorder=(from,to)=>{if(!from||!to||from===to)return;const next=DashboardColumnsPolicy.reorder(columns,from,to);if(next.join('|')===columns.join('|'))return;config.dashboardHistoryColumns=next;run(save);draw();};
  for(const key of columns){const th=header.createEl('th',{text:allColumns.find(x=>x[0]===key)?.[1]||key,attr:{draggable:'true','data-column':key}});th.addEventListener('dragstart',e=>{dragKey=key;th.classList.add('gt06-dragging');e.dataTransfer?.setData('text/plain',key);if(e.dataTransfer)e.dataTransfer.effectAllowed='move';});th.addEventListener('dragend',()=>{dragKey='';th.classList.remove('gt06-dragging');});th.addEventListener('dragover',e=>{if(dragKey){e.preventDefault();if(e.dataTransfer)e.dataTransfer.dropEffect='move';}});th.addEventListener('drop',e=>{e.preventDefault();const from=dragKey||e.dataTransfer?.getData('text/plain');reorder(from,key);});}
  if(columns.length)for(const r of current.slice().reverse().slice(0,250)){const tr=table.createEl('tr');for(const key of columns){const td=tr.createEl('td');if(key==='ended')td.setText(O.moment(r.end).format((config.dashboardDateFormat||'MMM D, YYYY')+' '+(config.timeOnlyFormat||'HH:mm')));else if(key==='type')td.setText(r.is_break?config.restName:config.workName);else if(key==='duration')td.setText(humanDuration(r.duration));else if(key==='task')td.setText(r.taskPath?(v06TaskCaption(v06TaskKey(r),[r])):'—');else if(key==='taskPath')td.setText(r.taskPath||'—');else if(key==='taskBlock')td.setText(v06Block(r.taskBlock)||'—');else if(key==='sessionRef')td.setText(r._gtAlias?'gt-'+r._gtAlias:'—');else if(key==='label')td.setText(r.label||'—');else if(key==='tag')td.setText(r.tag?'#'+String(r.tag).replace(/^#+/,''):'—');else if(key==='source')td.setText(r.source||'Unknown');else if(key==='comment')td.setText(r.notes||'—');else if(key==='interruptions')td.setText(String(r.interruptions||0));else if(key==='secondary'){for(const [i,t] of (r.secondaryTasks||[]).entries()){if(i)td.createSpan({text:', '});const a=td.createEl('a',{text:t.name||v06NoteName(t.path),attr:{href:'#'}});a.onclick=e=>{e.preventDefault();taskService.open({path:t.path,blockLink:' ^'+t.block}).catch(reportTaskError);};}}else if(key==='actions'){td.classList.add('gt06-history-actions');if(r.taskPath)v06IconButton(td,'external-link','Open associated task or note',()=>{const f=vault.getAbstractFileByPath(r.taskPath);if(!(f instanceof O.TFile))return new O.Notice('Associated note no longer exists');const block=v06Block(r.taskBlock);if(block)plugin.app.workspace.openLinkText(f.path.replace(/\.md$/i,'')+'#^'+block,'',false);else plugin.app.workspace.getLeaf(false).openFile(f);});v06IconButton(td,'trash-2','Review deletion',()=>openDeletion(r));}}}
  if(current.length>250)body.createEl('p',{text:'Showing latest 250 sessions; totals include all.'});
}
};let periodControl;const periodRow=new O.Setting(controls).setName('Period');periodRow.settingEl.classList.add('gt06-dashboard-period-row');periodRow.addDropdown(d=>{periodControl=d;d.addOption('day','Daily').addOption('week','Weekly').addOption('month','Monthly').addOption('year','Yearly').addOption('custom','Custom date range').setValue(period).onChange(v=>{period=v;config.dashboardPeriod=v;offset=0;dates.settingEl.hidden=v!=='custom';run(save);draw();});}).addButton(b=>b.setButtonText('Previous').onClick(()=>{if(period!=='custom'){offset++;draw();}})).addButton(b=>b.setButtonText('Next').onClick(()=>{if(period!=='custom'){offset=Math.max(0,offset-1);draw();}})).addButton(b=>b.setButtonText('Refresh').onClick(()=>run(()=>drawDashboard(dashboard))));const dates=new O.Setting(controls).setName('Custom start / end');dates.settingEl.hidden=period!=='custom';for(const [value,set] of [[customStart,v=>customStart=v],[customEnd,v=>customEnd=v]]){const input=dates.controlEl.createEl('input');input.type='date';input.value=value;input.addEventListener('change',()=>{set(input.value);period='custom';periodControl?.setValue(period);Object.assign(config,{dashboardPeriod:period,dashboardStart:customStart,dashboardEnd:customEnd});run(save);draw();});}new O.Setting(controls).setName('Date format').addText(t=>t.setPlaceholder('MMM D, YYYY').setValue(config.dashboardDateFormat||'MMM D, YYYY').onChange(v=>{config.dashboardDateFormat=v.trim()||'MMM D, YYYY';run(save);draw();}));new O.Setting(controls).setName('Chart').addDropdown(d=>d.addOption('bar','Bar').addOption('line','Line').addOption('cumulative','Cumulative').addOption('pie','Pie / labels').addOption('pie-phases','Pie / focus and rest').addOption('table','Table').setValue(chartType).onChange(v=>{chartType=v;config.dashboardChart=v;run(save);draw();})).addDropdown(d=>d.addOption('both',config.workName+' + '+config.restName).addOption('focus',config.workName).addOption('rest',config.restName).setValue(metric).onChange(v=>{metric=v;config.dashboardMetric=v;run(save);draw();}));new O.Setting(controls).setName('Source').addDropdown(d=>{d.addOption('all','All sources');for(const src of new Set(rows.map(r=>r.source||'Unknown (older marker)')))d.addOption(src,src);d.setValue(source).onChange(v=>{source=v;draw();});});new O.Setting(controls).setName('Label').addDropdown(d=>{d.addOption('all','All labels');for(const l of new Set(rows.map(r=>r.label||'Uncategorized')))d.addOption(l,l);d.onChange(v=>{labelFilter=v;draw();});});new O.Setting(controls).setName('Task').addDropdown(d=>{d.addOption('all','All tasks');for(const t of analytics(rows).tasks.keys())d.addOption(t,v06TaskCaption(t,rows));d.onChange(v=>{taskFilter=v;draw();});});draw();};plugin.addCommand({id:'goodtime-statistics',name:'Open focus dashboard',callback:()=>run(async()=>{let leaf=plugin.app.workspace.getLeavesOfType(dashboardType)[0];if(!leaf){leaf=plugin.app.workspace.getLeaf('tab');await leaf.setViewState({type:dashboardType,active:true});}else await drawDashboard(leaf.view);await plugin.app.workspace.revealLeaf(leaf);})});
plugin.addCommand({id:'goodtime-migrate-refs',name:'Goodtime: Migrate long comments to compact references',callback:()=>{const modal=new O.Modal(plugin.app);modal.contentEl.createEl('p',{text:'Back up your vault. This creates a JSON backup of affected notes and replaces old session comments with compact references.'});new O.Setting(modal.contentEl).addButton(b=>b.setButtonText('Migrate').onClick(()=>{modal.close();run(async()=>{const changes=[];for(const f of vault.getMarkdownFiles()){const old=await vault.read(f);let next=old;for(const m of old.matchAll(/<!-- goodtime:v1:([a-f0-9]+):([a-f0-9]+) -->/g)){const row=normalize(decode(m[2]));if(!row.source)row.source=old.slice(old.lastIndexOf('\n',m.index)+1,m.index).includes('(source:: Goodtime)')?'Goodtime':'Unknown (older marker)';if(key(row)!==m[1])throw Error('Invalid marker in '+f.path);const ref=await remember(row);next=next.replace(m[0],ref);}if(next!==old){next=next.split('\n').map(line=>lineRef(line).length?line.replace(/\(duration::\s*([\d.]+)m\)/,(_,n)=>'(duration:: '+humanDuration(Number(n))+')'):line).join('\n');changes.push({f,old,next:compactLog(next)});}}if(changes.length)await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-migration-'+Date.now()+'.json'),JSON.stringify(changes.map(x=>({path:x.f.path,content:x.old}))));for(const x of changes)await vault.process(x.f,current=>{if(current!==x.old)throw Error('Note changed during migration: '+x.f.path);return x.next;});event('Migration',changes.length+' notes');new O.Notice('Migrated '+changes.length+' notes');});}));modal.open();}});
const migrationPath=O.normalizePath(plugin.manifest.dir+'/goodtime-reformat-last.json');
const reformatDialog=()=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('h2',{text:'Reformat session logs'});let scope='note',target=config.logStyle==='original'?'compact':config.logStyle,legacy=false;const summary=m.contentEl.createEl('p',{text:'Marked session lines use their exact index metadata. Optional legacy conversion is best-effort; unknown/custom multiline records are left alone. Preview does not modify files.'});const actions=m.contentEl.createDiv();const clear=()=>{actions.empty();summary.setText('Choose Preview to calculate changes.');};new O.Setting(m.contentEl).setName('Scope').addDropdown(d=>d.addOption('note','Current note').addOption('folder','Current note folder').addOption('vault','Entire vault').setValue(scope).onChange(v=>{scope=v;clear();}));new O.Setting(m.contentEl).setName('Target').addDropdown(d=>{for(const x of ['compact','simple','minimal','verbose','table','custom'])d.addOption(x,x);d.setValue(target).onChange(v=>{target=v;clear();});});new O.Setting(m.contentEl).setName('Include recognizable legacy verbose logs').setDesc('Their timestamps and durations are only as precise as the original displayed values.').addToggle(t=>t.setValue(legacy).onChange(v=>{legacy=v;clear();}));new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Preview').onClick(()=>run(async()=>{actions.empty();if(indexError)throw indexError;const base=JSON.stringify(index),draft={...index},plan=[],active=plugin.app.workspace.getActiveFile(),files=scope==='vault'?vault.getMarkdownFiles():scope==='folder'?(active?vault.getMarkdownFiles().filter(f=>f.parent?.path===active.parent?.path):[]):active?[active]:[];const lookup=aliases(index),seen=await readRecords(),buckets=makeBuckets(seen.values());let count=0,skip=0,legacyCount=0;for(const f of files){const old=await vault.read(f),nl=old.includes('\r\n')?'\r\n':'\n',out=[];for(const {line,skip:ignore} of noteLines(old)){if(ignore){out.push(line);continue;}const refs=lineRef(line);let r=null;if(refs.length===1&&/^\s*[-*+|]\s?/.test(line)){r=index[lookup.get(refToken(refs[0]))];if(!r)skip++;}else if(legacy&&!refs.length){const candidate=legacyFromLine(line,parseLegacyDate);if(candidate){if(classify(candidate,seen,buckets).kind==='new'){r=candidate;legacyCount++;seen.set(key(r),r);if(!buckets.has(bucketKey(r)))buckets.set(bucketKey(r),[]);buckets.get(bucketKey(r)).push(r);}else skip++;}}else if(refs.length)skip++;if(!r){out.push(line);continue;}const ref=await stageRef(r,draft,target==='table');out.push(formatLine(r,target,config,ref,(v,fmt)=>O.moment(v).format(fmt)));count++;}let next=out.join(nl);if(target!=='table')next=next.replace(/^\| Date \/ time \| Type \| Duration \| Label \| Ref \|\r?\n\| --- \| --- \| --- \| --- \| --- \|\r?\n(?=[-*+])/gm,'');next=layoutTables(next);if(next!==old)plan.push({path:f.path,old,next});}summary.setText(`${count} session lines (${legacyCount} legacy), ${plan.length} changed notes, ${skip} skipped. Preview has not modified the vault.`);if(plan.length){const sample=actions.createEl('pre',{text:plan[0].next.split('\n').filter(l=>lineRef(l).length).slice(0,3).join('\n')});sample.style.whiteSpace='pre-wrap';new O.Setting(actions).addButton(b=>b.setButtonText('Apply with backup').setCta().onClick(()=>{m.close();run(async()=>{if(JSON.stringify(index)!==base)throw Error('Session index changed since preview; preview again');for(const x of plan){const f=vault.getAbstractFileByPath(x.path);if(!(f instanceof O.TFile)||await vault.read(f)!==x.old)throw Error('Note changed since preview: '+x.path);}await vault.adapter.write(migrationPath,JSON.stringify(plan));await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-migration-'+Date.now()+'.json'),JSON.stringify(plan));await persistIndex(draft);let done=0;for(const x of plan){const f=vault.getAbstractFileByPath(x.path);await vault.process(f,current=>{if(current!==x.old)throw Error('Note changed during migration: '+x.path);return x.next;});noteCache.delete(x.path);done++;}event('Reformat',done+' notes');new O.Notice('Reformatted '+done+' notes');});}));}})));m.open();};
const moveHeadingPlan=async(files,from,to,removeEmpty=false)=>{if(indexError)throw indexError;const lookup=aliases(index),result=[];for(const f of files){const old=await vault.read(f);const r=HeadingPolicy.relocate(old,from,to,line=>{if(!lineRef(line).length&&!line.includes('goodtime:v1:'))return false;return Boolean(v06DeleteLine(line,index,lookup,parseLegacyDate));},{header:tableHeader,separator:tableSeparator},removeEmpty);if(r.text!==old)result.push({path:f.path,old,next:r.text,count:r.count});}return result;};
const moveHeadingDialog=(kind='daily',specificPath=null,previous=undefined)=>{const m=v06Modal('Move historical session logs');let scope='note',source=previous!==undefined?previous:Object.prototype.hasOwnProperty.call(config.headingPrevious||{},kind)?config.headingPrevious[kind]:HeadingPolicy.target(config[kind+'Heading'],config[kind+'HeadingLevel']),target=specificPath&&kind==='task'?(getTaskHeading(specificPath)===undefined?HeadingPolicy.target(config.taskHeading,config.taskHeadingLevel):getTaskHeading(specificPath)):HeadingPolicy.target(config[kind+'Heading'],config[kind+'HeadingLevel']),fromLevel=String(source?.level||0),fromName=source?.name||'',toLevel=String(target?.level||0),toName=target?.name||'',removeEmpty=false;const summary=m.contentEl.createEl('p',{text:'Only complete marked session lines are moved. Other text and unknown legacy lines remain. Use Any section only for notes whose session records all belong together. Preview creates no files.'});const controls=m.contentEl.createDiv(),actions=m.contentEl.createDiv();const invalidate=()=>{actions.empty();summary.setText('Preview to calculate changes; no notes have been changed.');};new O.Setting(controls).setName('Scope').addDropdown(d=>d.addOption('note','Current / selected note').addOption('folder','Current note folder').addOption('vault','Entire vault').setValue(scope).onChange(v=>{scope=v;invalidate();}));const levels=Object.entries(HeadingPolicy.levels);const selectLevel=(row,value,change,any=false)=>row.addDropdown(d=>{for(const [id,label] of levels)d.addOption(id,id==='0'&&any?'Any section':label);d.setValue(value).onChange(v=>{change(v);invalidate();});});selectLevel(new O.Setting(controls).setName('Old heading level'),fromLevel,v=>fromLevel=v,true);new O.Setting(controls).setName('Old heading title').addText(t=>t.setValue(fromName).onChange(v=>{fromName=v;invalidate();}));selectLevel(new O.Setting(controls).setName('New heading level'),toLevel,v=>toLevel=v);new O.Setting(controls).setName('New heading title').addText(t=>t.setValue(toName).onChange(v=>{toName=v;invalidate();}));new O.Setting(controls).setName('Remove old heading if empty').setDesc('Only if no child sections or other content remain.').addToggle(t=>t.setValue(false).onChange(v=>{removeEmpty=v;invalidate();}));new O.Setting(controls).addButton(b=>b.setButtonText('Preview move').onClick(()=>run(async()=>{actions.empty();const from=HeadingPolicy.target(fromName,fromLevel),to=HeadingPolicy.target(toName,toLevel);if((Number(fromLevel)&&!from)||(Number(toLevel)&&!to))throw Error('Enter a heading title');const active=specificPath?vault.getAbstractFileByPath(specificPath):plugin.app.workspace.getActiveFile(),files=scope==='vault'?vault.getMarkdownFiles():scope==='folder'?(active?vault.getMarkdownFiles().filter(f=>f.parent?.path===active.parent?.path):[]):active?[active]:[];const plan=await moveHeadingPlan(files,from,to,removeEmpty);summary.setText(`${plan.reduce((n,x)=>n+x.count,0)} session lines across ${plan.length} notes. No changes made.`);for(const x of plan.slice(0,30))actions.createEl('p',{text:x.path+' · '+x.count+' lines'});if(!plan.length)return;new O.Setting(actions).addButton(btn=>btn.setButtonText('Apply with backup').setCta().onClick(()=>{m.close();run(async()=>{await v06ValidatePlan(plan);await vault.adapter.write(migrationPath,JSON.stringify(plan));await vault.adapter.write(O.normalizePath(plugin.manifest.dir+'/goodtime-heading-migration-'+Date.now()+'.json'),JSON.stringify(plan));for(const x of plan){const f=vault.getAbstractFileByPath(x.path);await vault.process(f,current=>{if(current!==x.old)throw Error('Note changed during move: '+x.path);return x.next;});noteCache.delete(x.path);}if(config.headingPrevious&&Object.prototype.hasOwnProperty.call(config.headingPrevious,kind)){delete config.headingPrevious[kind];await save();}event('Move headings',plan.length+' notes');new O.Notice('Historical logs moved. Undo last reformat restores unchanged notes.');});}));})));m.open();};
plugin.addCommand({id:'goodtime-move-headings',name:'Goodtime: Move historical logs to another heading',callback:()=>moveHeadingDialog()});
plugin.addCommand({id:'goodtime-reformat',name:'Goodtime: Reformat existing session logs',callback:reformatDialog});
plugin.addCommand({id:'goodtime-reformat-undo',name:'Goodtime: Undo last reformat (unchanged notes only)',callback:()=>{const m=new O.Modal(plugin.app);m.contentEl.createEl('p',{text:'Restore the previous text only for notes still identical to the migration output? Edited notes are skipped.'});new O.Setting(m.contentEl).addButton(b=>b.setButtonText('Restore').onClick(()=>{m.close();run(async()=>{const changes=JSON.parse(await vault.adapter.read(migrationPath));let done=0;for(const x of changes){const f=vault.getAbstractFileByPath(x.path);if(f instanceof O.TFile)await vault.process(f,current=>{if(current!==x.next)return current;done++;return x.old;});}new O.Notice('Restored '+done+' of '+changes.length+' notes');});}));m.open();}});
const drawChart=(body,series,labels,type,metric,c)=>{
  const metrics=v06ChartKeys(metric), valueLabel=k=>k==='focus'?c.workName:c.restName, color=k=>k==='focus'?c.accent:c.restColor;
  body.createEl('h3',{text:type==='pie'?(labels?.length===2&&labels[0][0]===c.workName&&labels[1][0]===c.restName?'Focus vs rest':metric==='both'?'Time by label':'Time by '+(metric==='focus'?c.workName:c.restName)):'Activity chart'});
  const entries=type==='pie'?labels.filter(x=>v06ChartValue(x[1],metric)>0):series;
  if(type==='table'){
    const t=body.createEl('table',{cls:'gt06-chart-table'}),header=t.createEl('tr');header.createEl('th',{text:'Period'});for(const k of metrics)header.createEl('th',{text:valueLabel(k)});if(metrics.length===2)header.createEl('th',{text:'Total'});
    for(const [n,v] of entries){const tr=t.createEl('tr');tr.createEl('td',{text:n});for(const k of metrics)tr.createEl('td',{text:humanDuration(v[k]||0)});if(metrics.length===2)tr.createEl('td',{text:humanDuration(v06ChartValue(v,metric))});}return;
  }
  if(!entries.length){body.createEl('p',{text:'No sessions in this period'});return;}
  const host=body.createDiv({cls:'gt06-chart-host'}),legend=host.createDiv({cls:'gt06-chart-legend'});
  if(type!=='pie')for(const k of metrics){const item=legend.createSpan(),swatch=item.createSpan({cls:'gt06-swatch'});swatch.style.background=color(k);item.createSpan({text:valueLabel(k)});}
  const canvas=host.createDiv({cls:'gt06-chart-canvas'}),svg=v06SVG(canvas,'svg',{viewBox:'0 0 340 218',preserveAspectRatio:'xMidYMid meet',role:'group','aria-label':type==='pie'?'Time by label chart':'Focus and rest activity chart'});
  const elem=(tag,attrs,txt)=>{const e=v06SVG(svg,tag,attrs);if(txt!==undefined)e.textContent=txt;return e;};
  const tooltip=canvas.createDiv({cls:'gt06-chart-tooltip'});tooltip.hidden=true;tooltip.setAttribute('role','status');
  const showInfo=(n,v,x,y)=>{
    tooltip.empty();tooltip.createEl('strong',{text:n});for(const k of metrics){const row=tooltip.createDiv({cls:'gt06-tip-row'}),dot=row.createSpan({cls:'gt06-swatch'});dot.style.background=color(k);row.createSpan({text:valueLabel(k)});row.createEl('b',{text:humanDuration(v[k]||0)});}if(metrics.length===2){const total=tooltip.createDiv({cls:'gt06-tip-total'});total.createSpan({text:'Total'});total.createEl('b',{text:humanDuration(v06ChartValue(v,metric))});}
    tooltip.hidden=false;
    const box=svg.getBoundingClientRect(),parent=canvas.getBoundingClientRect();
    // The viewbox and CSS preserve a fixed aspect ratio; the CTM handles any letterboxing.
    const matrix=svg.getScreenCTM?.();let left=box.left-parent.left+x/340*box.width,top=box.top-parent.top+y/218*box.height;
    if(matrix&&typeof svg.createSVGPoint==='function'){const p=svg.createSVGPoint();p.x=x;p.y=y;const q=p.matrixTransform(matrix);left=q.x-parent.left;top=q.y-parent.top;}
    const tw=tooltip.offsetWidth,th=tooltip.offsetHeight;const limit=Math.max(0,parent.width-tw-4);
    tooltip.style.left=Math.max(0,Math.min(limit,left+(left+tw+12<=parent.width?10:-tw-10)))+'px';tooltip.style.top=Math.max(0,Math.min(Math.max(0,parent.height-th),top-th-8))+'px';
  };
  const hide=()=>{tooltip.hidden=true;};
  if(type==='pie'){
    const total=entries.reduce((n,x)=>n+v06ChartValue(x[1],metric),0),circ=2*Math.PI*70,colors=[c.accent,c.restColor,'#a394c3','#d1a45d','#df776d','#8c99a8'];let offset=0;
    for(const [i,[n,v]] of entries.entries()){
      const len=v06ChartValue(v,metric)/total*circ,swatch=c.labels?.[n]?.color||colors[i%colors.length];
      const arc=elem('circle',{cx:170,cy:100,r:70,fill:'none',stroke:swatch,'stroke-width':33,'stroke-dasharray':`${len} ${circ-len}`,'stroke-dashoffset':-offset,transform:'rotate(-90 170 100)',tabindex:0,role:'button','aria-label':n+': '+humanDuration(v06ChartValue(v,metric))});offset+=len;
      const show=()=>showInfo(n,v,170,95);arc.addEventListener('pointerenter',show);arc.addEventListener('focus',show);arc.addEventListener('click',show);arc.addEventListener('pointerleave',hide);arc.addEventListener('blur',hide);arc.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
      const b=legend.createEl('button',{cls:'gt06-legend-item'});const s=b.createSpan({cls:'gt06-swatch'});s.style.background=swatch;b.createSpan({text:n+' · '+Math.round(v06ChartValue(v,metric)/total*100)+'%'});b.onclick=show;b.onpointerenter=show;b.onpointerleave=hide;
    }
    elem('text',{x:170,y:100,'text-anchor':'middle',fill:'currentColor','font-size':15,'font-weight':600},humanDuration(total));elem('text',{x:170,y:118,'text-anchor':'middle',fill:'currentColor','font-size':9,opacity:.7},metrics.length===2?'Combined':valueLabel(metrics[0]));return;
  }
  const x0=45,x1=332,y0=15,y1=182,w=(x1-x0)/entries.length;
  const high=Math.max(1,...entries.flatMap(([,v])=>metrics.map(k=>Number(v[k])||0))),magnitude=10**Math.floor(Math.log10(high/4)),step=[1,2,2.5,5,10].map(n=>n*magnitude).find(n=>n>=high/4)||high/4,max=step*4;
  const y=v=>y1-Math.max(0,Number(v)||0)/max*(y1-y0),center=i=>x0+(i+.5)*w;
  for(let i=0;i<=4;i++){const yy=y(step*i);elem('line',{x1:x0,x2:x1,y1:yy,y2:yy,stroke:'currentColor',opacity:.11});elem('text',{x:x0-4,y:yy+3,'text-anchor':'end','font-size':8,fill:'currentColor',opacity:.75},humanDuration(step*i));}
  elem('line',{x1:x0,x2:x0,y1:y0,y2:y1,stroke:'currentColor',opacity:.2});elem('line',{x1:x0,x2:x1,y1:y1,y2:y1,stroke:'currentColor',opacity:.2});
  const barX=(i,j)=>center(i)+(j-(metrics.length-1)/2)*w*.38;
  for(const [j,k] of metrics.entries()){
    if(type==='line')elem('polyline',{points:entries.map(([,v],i)=>`${center(i)},${y(v[k])}`).join(' '),stroke:color(k),fill:'none','stroke-width':2,'stroke-linejoin':'round','stroke-linecap':'round'});
    entries.forEach(([,v],i)=>{const yy=y(v[k]);if(type==='line')elem('circle',{cx:center(i),cy:yy,r:2.4,fill:color(k)});else elem('rect',{x:barX(i,j)-w*(metrics.length===2?.16:.32),y:yy,width:w*(metrics.length===2?.32:.64),height:Math.max(0,y1-yy),rx:1,fill:color(k)});});
  }
  entries.forEach(([n],i)=>{if(entries.length<=12||i%Math.ceil(entries.length/8)===0||i===entries.length-1)elem('text',{x:center(i),y:198,'text-anchor':'middle','font-size':8,fill:'currentColor',opacity:.8},n);});
  const vertical=elem('line',{stroke:'currentColor','stroke-dasharray':'2 3',opacity:.7,'stroke-width':.8,'pointer-events':'none'}),horizontal=elem('line',{stroke:'currentColor','stroke-dasharray':'2 3',opacity:.7,'stroke-width':.8,'pointer-events':'none'}),dot=elem('circle',{r:3.5,stroke:'var(--background-primary)','stroke-width':1.5,'pointer-events':'none'});
  const cross=[vertical,horizontal,dot];const clear=()=>{cross.forEach(e=>e.style.display='none');hide();};clear();
  const inspect=(i,k)=>{const [n,v]=entries[i],xx=type==='line'?center(i):barX(i,metrics.indexOf(k)),yy=y(v[k]);for(const [el,attrs] of [[vertical,{x1:xx,x2:xx,y1:y0,y2:y1}],[horizontal,{x1:x0,x2:x1,y1:yy,y2:yy}],[dot,{cx:xx,cy:yy,fill:color(k)}]]){for(const [a,b] of Object.entries(attrs))el.setAttribute(a,String(b));el.style.display='';}showInfo(n,v,xx,yy);};
  const pointOf=ev=>{const matrix=svg.getScreenCTM?.();if(matrix&&typeof svg.createSVGPoint==='function'){const p=svg.createSVGPoint();p.x=ev.clientX;p.y=ev.clientY;return p.matrixTransform(matrix.inverse());}const rect=svg.getBoundingClientRect();return {x:(ev.clientX-rect.left)/rect.width*340,y:(ev.clientY-rect.top)/rect.height*218};};
  let pinned=null;const hits=[];
  entries.forEach(([n,v],i)=>{const hit=elem('rect',{x:x0+i*w,y:y0,width:w,height:y1-y0,fill:'transparent',tabindex:0,role:'button','aria-label':n+' · '+metrics.map(k=>valueLabel(k)+': '+humanDuration(v[k]||0)).join(' · ')});hits.push(hit);
    const nearest=ev=>{const p=pointOf(ev);return metrics.reduce((a,k)=>{const distance=k=>Math.abs(p.y-y(v[k]))+(type==='line'?0:Math.abs(p.x-barX(i,metrics.indexOf(k))));return distance(k)<distance(a)?k:a;},metrics[0]);};
    hit.addEventListener('pointermove',ev=>inspect(i,nearest(ev)));hit.addEventListener('pointerenter',ev=>inspect(i,nearest(ev)));hit.addEventListener('pointerleave',()=>{if(pinned)inspect(...pinned);else clear();});hit.addEventListener('focus',()=>inspect(i,metrics[0]));hit.addEventListener('blur',()=>{if(pinned)inspect(...pinned);else clear();});hit.addEventListener('click',ev=>{pinned=[i,nearest(ev)];inspect(...pinned);});hit.addEventListener('keydown',ev=>{if(ev.key==='Escape'){pinned=null;clear();}else if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();hits[Math.max(0,Math.min(hits.length-1,i+(ev.key==='ArrowRight'?1:-1)))]?.focus();}else if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();pinned=[i,metrics[0]];inspect(...pinned);}});
  });
};
plugin.registerView(dashboardType,leaf=>new Dashboard(leaf));plugin.app.workspace.onLayoutReady(()=>{const frozen=flow.mode!=='idle'?flowTask:timer?.state?.inSession?nativeTask:timer?.goodtimePendingTask?.();taskService.restore(frozen).catch(e=>event('Task recovery',e.message));});const runningVersion=String(plugin.manifest.version||'unknown');console.info('Goodtime Bridge '+runningVersion+' loaded');event('Startup',runningVersion);this.registerInterval(window.setInterval(()=>{if(config.auto)scan(false);},60000));this.registerInterval(window.setInterval(()=>{if(flow.mode!=='idle'&&!flowSuspended)run(saveFlow);},5000));this.registerInterval(window.setInterval(()=>{if(config.flowReminder&&flow.mode==='work'&&!flowSuspended&&segmentStart&&Date.now()-segmentStart>=3600000&&flowReminderSentFor!==segmentStart){flowReminderSentFor=segmentStart;reminders.notify({mode:'WORK',startTime:segmentStart},'You have been focusing for one hour without a rest. Consider taking a break.');event('Flow rest reminder','One hour of uninterrupted focus');}},30000));this.registerInterval(window.setInterval(()=>run(()=>vault.adapter.write(debugPath,JSON.stringify(debug))),15000));};
})();
