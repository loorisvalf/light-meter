const FREEZEPLUGIN = {
  "id": "freezemarker",
  "afterDatasetsDraw": function (chart) {
    if (!config.app.freeze.active) return;
    const area = chart.chartArea;
    const ctx = chart.ctx;
    if (!area || !ctx) return;
    /*  */
    ctx.save();
    ctx.strokeStyle = "rgba(128, 128, 128, 0.9)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(area.right - 2, area.top);
    ctx.lineTo(area.right - 2, area.bottom);
    ctx.stroke();
    ctx.restore();
  }
};

var config = {
  "addon": {
    "camera": "chrome://settings/content/camera",
    "homepage": function () {
      return chrome.runtime.getManifest().homepage_url;
    }
  },
  "resize": {
    "timeout": null,
    "method": function () {
      if (config.port.name === "win") {
        if (config.resize.timeout) window.clearTimeout(config.resize.timeout);
        config.resize.timeout = window.setTimeout(async function () {
          const current = await chrome.windows.getCurrent();
          /*  */
          config.storage.write("interface.size", {
            "top": current.top,
            "left": current.left,
            "width": current.width,
            "height": current.height
          });
        }, 1000);
      }
    }
  },
  "storage": {
    "local": {},
    "read": function (id) {
      return config.storage.local[id];
    },
    "load": function (callback) {
      chrome.storage.local.get(null, function (e) {
        config.storage.local = e;
        callback();
      });
    },
    "write": function (id, data) {
      if (id) {
        if (data !== '' && data !== null && data !== undefined) {
          let tmp = {};
          tmp[id] = data;
          config.storage.local[id] = data;
          chrome.storage.local.set(tmp, function () {});
        } else {
          delete config.storage.local[id];
          chrome.storage.local.remove(id, function () {});
        }
      }
    }
  },
  "port": {
    "name": '',
    "connect": function () {
      config.port.name = "webapp";
      const context = document.documentElement.getAttribute("context");
      /*  */
      if (chrome.runtime) {
        if (chrome.runtime.connect) {
          if (context !== config.port.name) {
            if (document.location.search === "?tab") config.port.name = "tab";
            if (document.location.search === "?win") config.port.name = "win";
            if (document.location.search === "?popup") config.port.name = "popup";
            /*  */
            if (config.port.name === "popup") {
              document.documentElement.style.width = "780px";
              document.documentElement.style.height = "600px";
            }
            /*  */
            chrome.runtime.connect({"name": config.port.name});
          }
        }
      }
      /*  */
      document.documentElement.setAttribute("context", config.port.name);
    }
  },
  "load": function () {
    config.app.elements.theme = document.getElementById("theme");
    config.app.elements.video = document.querySelector(".video");
    config.app.elements.canvas = document.querySelector("canvas");
    config.app.elements.loader = document.querySelector(".loader");
    config.app.elements.camera = document.getElementById("camera");
    config.app.elements.reload = document.getElementById("reload");
    config.app.elements.support = document.getElementById("support");
    config.app.elements.interval = document.getElementById("interval");
    config.app.elements.donation = document.getElementById("donation");
    config.app.elements.range = document.getElementById("precision-factor");
    config.app.elements.calibration = document.getElementById("calibration");
    config.app.elements.context = config.app.elements.canvas.getContext("2d");
    config.app.elements.progress = config.app.elements.loader.querySelector('p');
    config.app.elements.rgb = document.getElementById("rgb");
    config.app.elements.pause = document.getElementById("pause");
    config.app.elements.reset = document.getElementById("reset");
    config.app.elements.level = document.getElementById("level");
    config.app.elements.export = document.getElementById("export");
    config.app.elements.import = document.getElementById("import");
    config.app.elements.history = document.getElementById("history");
    config.app.elements.settings = document.getElementById("settings");
    config.app.elements.backbutton = document.getElementById("backbutton");
    config.app.elements.reloadbutton = document.getElementById("reloadbutton");
    config.app.elements.duration = document.getElementById("duration");
    config.app.elements.luminance = document.getElementById("luminance");
    config.app.elements.importfile = document.getElementById("import-file");
    config.app.elements.startpaused = document.getElementById("start-paused");
    config.app.elements.themedefault = document.getElementById("theme-default");
    config.app.elements.smooth = document.getElementById("smooth");
    config.app.elements.grid = document.getElementById("grid");
    config.app.elements.axistitle = document.getElementById("axis-title");
    config.app.elements.canvassize = document.getElementById("canvas-size");
    config.app.elements.resolution = document.getElementById("resolution");
    config.app.elements.facing = document.getElementById("facing");
    config.app.elements.opacity = document.getElementById("video-opacity");
    config.app.elements.record = document.getElementById("record");
    config.app.elements.recordformat = document.getElementById("record-format");
    config.app.elements.freeze = document.getElementById("freeze");
    config.app.elements.snapshot = document.getElementById("snapshot");
    config.app.elements.copysnapshot = document.getElementById("copysnapshot");
    config.app.elements.flicker = document.getElementById("flicker");
    config.app.elements.stats = document.getElementById("stats");
    config.app.elements.contrastvalue = document.getElementById("contrast-value");
    config.app.elements.meteringarea = document.getElementById("metering-area");
    config.app.elements.showstats = document.getElementById("show-stats");
    config.app.elements.showflicker = document.getElementById("show-flicker");
    config.app.elements.showcontrast = document.getElementById("show-contrast");
    config.app.elements.detail = document.getElementById("show-detail");
    config.app.elements.showbadge = document.getElementById("show-badge");
    config.app.elements.threshold = document.getElementById("threshold");
    config.app.elements.wizard = document.getElementById("wizard");
    /*  */
    config.app.elements.videogrid = document.createElement("span");
    config.app.elements.videogrid.className = "video-grid";
    config.app.elements.video.appendChild(config.app.elements.videogrid);
    config.app.elements.videoclose = document.createElement("span");
    config.app.elements.videoclose.className = "video-close";
    config.app.elements.videoclose.title = "Close preview";
    config.app.elements.videoclose.textContent = "×";
    config.app.elements.videoclose.setAttribute("role", "button");
    config.app.elements.videoclose.setAttribute("tabindex", "0");
    config.app.elements.videoclose.setAttribute("aria-label", "Close preview");
    config.app.elements.video.appendChild(config.app.elements.videoclose);
    /*  */
    config.app.elements.reload.addEventListener("click", function () {
      document.location.reload();
    });
    /*  */
    config.app.elements.camera.addEventListener("change", function (e) {
      config.app.show.camera = e.target.checked;
      config.app.elements.video.style.display = config.app.show.camera ? "flex": "none";
      config.app.lightmeter.video.apply();
    });
    /*  */
    config.app.elements.video.addEventListener("pointerdown", config.app.lightmeter.video.ongrab, false);
    /*  */
    config.app.elements.videoclose.addEventListener("pointerdown", function (e) {e.stopPropagation()});
    config.app.elements.videoclose.addEventListener("click", config.app.lightmeter.video.onclose);
    /*  */
    window.addEventListener("resize", function () {
      config.app.canvassize.apply();
      if (window.lightchart) window.lightchart.resize();
      if (config.app.elements.video.style.display !== "none" && config.app.elements.video.offsetWidth) config.app.lightmeter.video.apply();
    });
    /*  */
    config.app.elements.calibration.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.calibration.value : Math.min(Math.max(target, 0), 255);
      /*  */
      config.app.calibration.value = value;
      config.app.elements.calibration.value = value;
    });
    /*  */
    config.app.elements.support.addEventListener("click", function () {
      if (config.port.name !== "webapp") {
        const url = config.addon.homepage();
        chrome.tabs.create({"url": url, "active": true});
      }
    }, false);
    /*  */
    config.app.elements.donation.addEventListener("click", function () {
      if (config.port.name !== "webapp") {
        const url = config.addon.homepage() + "?reason=support";
        chrome.tabs.create({"url": url, "active": true});
      }
    }, false);
    /*  */
    config.app.elements.interval.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.interval.value : Math.min(Math.max(target, 1), 10000);
      config.app.interval.value = value;
      config.app.elements.interval.value = value;
      if (config.app.lightmeter.running) config.app.lightmeter.render();
    });
    /*  */
    config.app.elements.range.addEventListener("input", function (e) {
      config.app.precision.live = Number(e.target.value);
      const percent = Math.round((config.app.precision.live / 128) * 100) + '%';
      const info = "inspecting " + config.app.precision.live + '×' + config.app.precision.live + " pixels";
      e.target.nextElementSibling.value = percent + ' ' + '(' + info + ')';
      config.app.lightmeter.video.gridupdate();
    });
    /*  */
    config.app.elements.range.addEventListener("change", function (e) {
      config.app.precision.live = null;
      config.app.precision.factor = Number(e.target.value);
      /*  */
      if (config.app.lightmeter.running) {
        config.app.lightmeter.started = false;
        config.app.lightmeter.video.listener();
      }
    });
    /*  */
    config.app.elements.theme.addEventListener("click", function () {
      const resolved = document.documentElement.getAttribute("theme");
      const mode = resolved === "dark" ? "light" : "dark";
      /*  */
      config.app.themedefault.mode = mode;
      config.app.theme.apply(mode);
      config.app.elements.themedefault.value = mode;
    });
    /*  */
    config.app.elements.settings.addEventListener("click", function () {
      if (document.documentElement.getAttribute("view") === "settings") {
        document.documentElement.removeAttribute("view");
        config.app.canvassize.apply();
        config.app.lightmeter.video.gridupdate();
        if (window.lightchart) window.lightchart.resize();
      } else {
        document.documentElement.setAttribute("view", "settings");
        const first = document.querySelector(".settings select");
        if (first) first.focus();
      }
    });
    /*  */
    config.app.elements.backbutton.addEventListener("click", function () {config.app.elements.settings.click()});
    /*  */
    config.app.elements.reloadbutton.addEventListener("click", function () {config.app.elements.reload.click()});
    /*  */
    config.app.elements.pause.addEventListener("click", function () {
      if (config.app.lightmeter.running) {
        config.app.lightmeter.pause();
      } else {
        config.app.lightmeter.start();
      }
    });
    /*  */
    config.app.elements.record.addEventListener("click", function () {
      if (config.app.recorder.active) {
        config.app.recorder.stop();
      } else {
        config.app.recorder.start();
      }
    });
    /*  */
    config.app.elements.freeze.addEventListener("click", config.app.freeze.toggle);
    config.app.elements.snapshot.addEventListener("click", config.app.snapshot.save);
    config.app.elements.copysnapshot.addEventListener("click", config.app.snapshot.copy);
    config.app.elements.wizard.addEventListener("click", config.app.wizard.open);
    /*  */
    config.app.elements.meteringarea.addEventListener("change", function (e) {
      config.app.meteringarea.mode = e.target.value;
      config.app.lightmeter.video.gridupdate();
    });
    /*  */
    config.app.elements.showstats.addEventListener("change", function (e) {
      config.app.showstats.enabled = e.target.checked;
      document.documentElement.setAttribute("data-stats", String(e.target.checked));
      config.app.layout.refresh();
      config.app.stats.apply();
    });
    /*  */
    config.app.elements.showflicker.addEventListener("change", function (e) {
      config.app.showflicker.enabled = e.target.checked;
      document.documentElement.setAttribute("data-flicker", String(e.target.checked));
      config.app.layout.refresh();
      /*  */
      if (e.target.checked && config.app.lightmeter.running) config.app.flicker.start();
      if (!e.target.checked) config.app.flicker.stop();
    });
    /*  */
    config.app.elements.showcontrast.addEventListener("change", function (e) {
      config.app.showcontrast.enabled = e.target.checked;
      document.documentElement.setAttribute("data-contrast", String(e.target.checked));
      config.app.layout.refresh();
      /*  */
      if (e.target.checked) config.app.contrast.apply();
    });
    /*  */
    config.app.elements.detail.addEventListener("change", function (e) {
      config.app.detail.enabled = e.target.checked;
      if (config.app.lightmeter.lastpixel && !config.app.freeze.active) config.app.lightmeter.readout(config.app.lightmeter.lastpixel);
    });
    /*  */
    config.app.elements.showbadge.addEventListener("change", function (e) {
      config.app.showbadge.enabled = e.target.checked;
      config.app.badge.last = 0;
      /*  */
      if (!e.target.checked) config.app.badge.clear();
      else if (config.app.lightmeter.lastpixel) config.app.badge.push(config.app.lightmeter.lastpixel.luminance);
    });
    /*  */
    config.app.elements.threshold.addEventListener("change", function (e) {
      const target = parseInt(e.target.value);
      const value = isNaN(target) ? config.app.threshold.value : Math.min(Math.max(target, 0), 255);
      /*  */
      config.app.threshold.value = value;
      config.app.elements.threshold.value = value;
    });
    /*  */
    config.app.elements.themedefault.addEventListener("change", function (e) {
      config.app.themedefault.mode = e.target.value;
      config.app.theme.apply(e.target.value);
    });
    /*  */
    config.app.elements.smooth.addEventListener("change", function (e) {
      config.app.smooth.value = e.target.value === "true";
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.grid.addEventListener("change", function (e) {
      config.app.gridmode.value = e.target.value;
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.axistitle.addEventListener("change", function (e) {
      config.app.axistitle.value = e.target.checked;
      config.app.chartstyle.apply();
    });
    /*  */
    config.app.elements.canvassize.addEventListener("change", function (e) {
      config.app.canvassize.mode = e.target.value;
      config.app.canvassize.apply();
    });
    /*  */
    config.app.elements.recordformat.addEventListener("change", function (e) {
      config.storage.write("record-format", e.target.value);
    });
    /*  */
    config.app.elements.history.addEventListener("change", function (e) {
      const value = parseInt(e.target.value);
      /*  */
      config.app.history.count = value;
      config.app.lightmeter.rebuild();
    });
    /*  */
    config.app.elements.startpaused.addEventListener("change", function (e) {
      config.app.session.paused = e.target.checked;
    });
    /*  */
    config.app.elements.resolution.addEventListener("change", function (e) {
      config.app.resolution.mode = e.target.value;
      config.app.lightmeter.video.restart();
    });
    /*  */
    config.app.elements.facing.addEventListener("change", function (e) {
      config.app.facing.mode = e.target.value;
      config.app.lightmeter.video.restart();
    });
    /*  */
    config.app.elements.opacity.addEventListener("change", function (e) {
      config.app.opacity.level = e.target.value;
      config.app.lightmeter.video.apply();
    });
    /*  */
    config.app.elements.export.addEventListener("click", config.app.settings.export);
    /*  */
    config.app.elements.import.addEventListener("click", function () {
      config.app.elements.importfile.click();
    });
    /*  */
    config.app.elements.importfile.addEventListener("change", config.app.settings.import);
    /*  */
    config.app.elements.reset.addEventListener("click", config.app.settings.reset);
    /*  */
    window.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const target = e.target;
      if (!target.getAttribute || target.getAttribute("role") !== "button") return;
      e.preventDefault();
      target.click();
    });
    /*  */
    window.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (config.app.wizard.active) {
        config.app.wizard.close();
        return;
      }
      const panel = document.querySelector(".settings");
      const inside = panel && panel.contains(document.activeElement);
      const open = document.documentElement.getAttribute("view");
      document.documentElement.removeAttribute("view");
      if (open) {
        config.app.canvassize.apply();
        config.app.lightmeter.video.gridupdate();
        if (window.lightchart) window.lightchart.resize();
      }
      if (inside) config.app.elements.settings.focus();
    }, true);
    /*  */
    document.documentElement.setAttribute("data-paused", "false");
    document.documentElement.setAttribute("data-recording", "false");
    document.documentElement.setAttribute("data-frozen", "false");
    document.documentElement.setAttribute("data-wizard", "false");
    document.documentElement.setAttribute("data-alert", "false");
    /*  */
    config.app.wizard.build();
    config.app.elements.wizardclose.addEventListener("click", config.app.wizard.close);
    config.app.elements.wizardmeasure.addEventListener("click", config.app.wizard.measure);
    config.app.elements.wizardapply.addEventListener("click", config.app.wizard.apply);
    config.app.elements.wizardcancel.addEventListener("click", config.app.wizard.close);
    /*  */
    config.app.elements.contrasta = document.getElementById("contrast-a");
    config.app.elements.contrastb = document.getElementById("contrast-b");
    config.app.elements.contrastclear = document.getElementById("contrast-clear");
    config.app.elements.contrasta.addEventListener("click", function () {config.app.contrast.sample("a")});
    config.app.elements.contrastb.addEventListener("click", function () {config.app.contrast.sample("b")});
    config.app.elements.contrastclear.addEventListener("click", config.app.contrast.clear);
    /*  */
    config.storage.load(config.app.start);
    window.removeEventListener("load", config.load, false);
  },
  "app": {
    "elements": {},
    "variable": {
      "data": DATA, 
      "options": OPTIONS,
      "plugins": [PLUGIN, FREEZEPLUGIN]
    },
    "precision": {
      "live": null,
      set factor (val) {config.storage.write("precision-factor", val)},
      get factor () {return config.app.precision.live !== null ? config.app.precision.live : (config.storage.read("precision-factor") !== undefined ? config.storage.read("precision-factor") : 16)}
    },
    "show": {
      set camera (val) {config.storage.write("show-camera", val)},
      get camera () {return config.storage.read("show-camera") !== undefined ? config.storage.read("show-camera") : false}
    },
    "canvassize": {
      set mode (val) {config.storage.write("canvas-size", val)},
      get mode () {return config.storage.read("canvas-size") !== undefined ? config.storage.read("canvas-size") : "responsive"},
      "apply": function () {
        const mode = config.app.canvassize.mode;
        const canvas = document.querySelector(".content canvas");
        const box = canvas.parentNode;
        /*  */
        if (mode === "fixed-width" || mode === "fixed-both") {
          box.style.width = Math.min(1000, window.innerWidth - 16) + "px";
          box.style.margin = "0 auto";
        } else {
          box.style.width = "";
          box.style.margin = "";
        }
        /*  */
        canvas.style.height = mode === "fixed-height" || mode === "fixed-both" ? "clamp(0px, calc(100vh - 230px - var(--meter-extra, 0px)), 500px)" : "";
      }
    },    
    "meteringarea": {
      set mode (val) {config.storage.write("metering-area", val)},
      get mode () {return config.storage.read("metering-area") !== undefined ? config.storage.read("metering-area") : "frame"}
    },
    "showstats": {
      set enabled (val) {config.storage.write("show-stats", val)},
      get enabled () {return config.storage.read("show-stats") !== undefined ? config.storage.read("show-stats") : false}
    },
    "showflicker": {
      set enabled (val) {config.storage.write("show-flicker", val)},
      get enabled () {return config.storage.read("show-flicker") !== undefined ? config.storage.read("show-flicker") : false}
    },
    "showcontrast": {
      set enabled (val) {config.storage.write("show-contrast", val)},
      get enabled () {return config.storage.read("show-contrast") !== undefined ? config.storage.read("show-contrast") : false}
    },
    "detail": {
      set enabled (val) {config.storage.write("show-detail", val)},
      get enabled () {return config.storage.read("show-detail") !== undefined ? config.storage.read("show-detail") : true}
    },
    "showbadge": {
      set enabled (val) {config.storage.write("show-badge", val)},
      get enabled () {return config.storage.read("show-badge") !== undefined ? config.storage.read("show-badge") : false}
    },
    "threshold": {
      set value (val) {config.storage.write("threshold", val)},
      get value () {return config.storage.read("threshold") !== undefined ? config.storage.read("threshold") : 0}
    },
    "luxfactor": {
      set value (val) {config.storage.write("lux-factor", val)},
      get value () {return config.storage.read("lux-factor") !== undefined ? config.storage.read("lux-factor") : 1}
    },
    "calibration": {
      set value (val) {config.storage.write("calibration", val)},
      get value () {return config.storage.read("calibration") !== undefined ? config.storage.read("calibration") : 0}
    },
    "interval": {
      "instance": null,
      set value (val) {config.storage.write("interval", val)},
      get value () {return config.storage.read("interval") !== undefined ? config.storage.read("interval") : 250}
    },
    "history": {
      set count (val) {config.storage.write("history", val)},
      get count () {return config.storage.read("history") !== undefined ? config.storage.read("history") : 30}
    },
    "session": {
      set paused (val) {config.storage.write("start-paused", val)},
      get paused () {return config.storage.read("start-paused") !== undefined ? config.storage.read("start-paused") : false}
    },
    "themedefault": {
      set mode (val) {config.storage.write("theme-default", val)},
      get mode () {return config.storage.read("theme-default") !== undefined ? config.storage.read("theme-default") : "system"}
    },
    "smooth": {
      set value (val) {config.storage.write("smooth", val)},
      get value () {return config.storage.read("smooth") !== undefined ? config.storage.read("smooth") : true}
    },
    "grid": {
      set value (val) {config.storage.write("grid", val)},
      get value () {return config.storage.read("grid") !== undefined ? config.storage.read("grid") : true}
    },
    "gridmode": {
      set value (val) {
        config.storage.write("grid-mode", val);
        config.storage.write("grid", val !== "none");
      },
      /*
        legacy fallback: before grid-mode existed the boolean grid key
        decided on/off, so map it here (true means "both")
      */
      get value () {
        const stored = config.storage.read("grid-mode");
        return stored !== undefined ? stored : (config.app.grid.value ? "both" : "none");
      }
    },
    "axistitle": {
      set value (val) {config.storage.write("axis-title", val)},
      get value () {return config.storage.read("axis-title") !== undefined ? config.storage.read("axis-title") : true}
    },
    "resolution": {
      set mode (val) {config.storage.write("resolution", val)},
      get mode () {return config.storage.read("resolution") !== undefined ? config.storage.read("resolution") : "auto"}
    },
    "facing": {
      set mode (val) {config.storage.write("facing", val)},
      get mode () {return config.storage.read("facing") !== undefined ? config.storage.read("facing") : "auto"}
    },
    "opacity": {
      set level (val) {config.storage.write("video-opacity", val)},
      get level () {return config.storage.read("video-opacity") !== undefined ? config.storage.read("video-opacity") : "90"}
    },
    "theme": {
      "apply": function (mode) {
        const resolved = mode === "system" ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : mode;
        /*  */
        document.documentElement.setAttribute("theme", resolved);
        config.app.update.chart.color(OPTIONS, resolved);
        /*  */
        if (window.lightchart) window.lightchart.update();
      },
      "listen": function () {
        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
          if (config.app.themedefault.mode === "system") config.app.theme.apply("system");
        });
      }
    },
    "settings": {
      "keys": ["theme-default", "history", "start-paused", "interval", "calibration", "precision-factor", "show-camera", "resolution", "facing", "video-opacity", "show-stats", "metering-area", "show-flicker", "show-contrast", "show-detail", "show-badge", "threshold", "lux-factor", "smooth", "grid", "grid-mode", "axis-title", "canvas-size", "record-format"],
      "sync": function () {
        config.app.elements.themedefault.value = config.app.themedefault.mode;
        config.app.elements.history.value = config.app.history.count;
        config.app.elements.startpaused.checked = config.app.session.paused;
        config.app.elements.smooth.value = String(config.app.smooth.value);
        config.app.elements.grid.value = config.app.gridmode.value;
        config.app.elements.axistitle.checked = config.app.axistitle.value;
        config.app.elements.canvassize.value = config.app.canvassize.mode;
        config.app.canvassize.apply();
        config.app.elements.recordformat.value = config.app.recorder.format;
        config.app.elements.resolution.value = config.app.resolution.mode;
        config.app.elements.facing.value = config.app.facing.mode;
        config.app.elements.opacity.value = config.app.opacity.level;
        config.app.elements.showstats.checked = config.app.showstats.enabled;
        config.app.elements.meteringarea.value = config.app.meteringarea.mode;
        config.app.elements.showflicker.checked = config.app.showflicker.enabled;
        config.app.elements.showcontrast.checked = config.app.showcontrast.enabled;
        config.app.elements.detail.checked = config.app.detail.enabled;
        config.app.elements.showbadge.checked = config.app.showbadge.enabled;
        /*  */
        config.app.elements.interval.value = config.app.interval.value;
        config.app.elements.calibration.value = config.app.calibration.value;
        config.app.elements.threshold.value = config.app.threshold.value;
        config.app.elements.camera.checked = config.app.show.camera;
        config.app.elements.range.value = config.app.precision.factor;
        const percent = Math.round((config.app.precision.factor / 128) * 100) + '%';
        const info = "inspecting " + config.app.precision.factor + '×' + config.app.precision.factor + " pixels";
        config.app.elements.range.nextElementSibling.value = percent + ' ' + '(' + info + ')';
        /*  */
        document.documentElement.setAttribute("data-stats", String(config.app.showstats.enabled));
        document.documentElement.setAttribute("data-flicker", String(config.app.showflicker.enabled));
        document.documentElement.setAttribute("data-contrast", String(config.app.showcontrast.enabled));
        config.app.layout.apply();
      },
      "sanitize": function (input) {
        const output = {};
        const clamp = function (e, min, max) {
          const value = parseInt(e);
          return isNaN(value) ? null : Math.min(Math.max(value, min), max);
        };
        const floate = function (e, min, max) {
          const value = parseFloat(e);
          return isNaN(value) ? null : Math.min(Math.max(value, min), max);
        };
        const pick = function (e, list) {return list.indexOf(e) !== -1 ? e : null};
        const flag = function (e) {return typeof e === "boolean" ? e : null};
        /*  */
        const rules = {
          "theme-default": function (e) {return pick(e, ["system", "light", "dark"])},
          "history": function (e) {return pick(parseInt(e), [30, 120, 600])},
          "resolution": function (e) {return pick(e, ["auto", "480", "720", "1080"])},
          "facing": function (e) {return pick(e, ["auto", "user", "environment"])},
          "video-opacity": function (e) {return pick(parseInt(e), [100, 90, 75, 50])},
          "metering-area": function (e) {return pick(e, ["frame", "half", "spot"])},
          "start-paused": flag,
          "show-camera": flag,
          "show-stats": flag,
          "show-flicker": flag,
          "show-contrast": flag,
          "show-detail": flag,
          "show-badge": flag,
          "smooth": flag,
          "grid": flag,
          "grid-mode": function (e) {return pick(e, ["none", "vertical", "horizontal", "both"])},
          "axis-title": flag,
          "canvas-size": function (e) {return pick(e, ["responsive", "fixed-height", "fixed-width", "fixed-both"])},
          "record-format": function (e) {return pick(e, ["csv", "txt"])},
          "interval": function (e) {return clamp(e, 1, 10000)},
          "calibration": function (e) {return clamp(e, 0, 255)},
          "threshold": function (e) {return clamp(e, 0, 255)},
          "lux-factor": function (e) {return floate(e, 0.001, 100000)},
          "precision-factor": function (e) {return clamp(e, 1, 128)}
        };
        /*  */
        for (const key in input) {
          if (typeof rules[key] === "function") {
            const value = rules[key](input[key]);
            if (value !== null) output[key] = value;
          }
        }
        /*  */
        return output;
      },
      "export": function () {
        const settings = {};
        /*  */
        for (const key of config.app.settings.keys) {
          const value = config.storage.read(key);
          if (value !== undefined) settings[key] = value;
        }
        /*  */
        const envelope = {
          "format": 1,
          "settings": settings,
          "app": "light-meter"
        };
        const blob = new Blob([JSON.stringify(envelope, null, 2)], {"type": "application/json"});
        const link = document.createElement("a");
        /*  */
        link.setAttribute("href", URL.createObjectURL(blob));
        link.setAttribute("download", "light-meter-settings.json");
        document.body.appendChild(link);
        link.click();
        link.remove();
        /*  */
        window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
      },
      "import": function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        /*  */
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const envelope = JSON.parse(reader.result);
            if (envelope && envelope.app === "light-meter" && envelope.format === 1 && envelope.settings) {
              const clean = config.app.settings.sanitize(envelope.settings);
              if (!Object.keys(clean).length) {
                window.alert("No valid settings found in the file!");
                return;
              }
              for (const key in clean) config.storage.write(key, clean[key]);
              window.setTimeout(function () {document.location.reload()}, 300);
            } else {
              window.alert("Invalid settings file!");
            }
          } catch (e) {
            window.alert("Invalid settings file!");
          }
        };
        /*  */
        reader.readAsText(file);
        e.target.value = '';
      },
      "reset": function () {
        if (window.confirm("Reset all settings to their defaults?")) {
          chrome.storage.local.clear(function () {
            config.storage.local = {};
            document.location.reload();
          });
        }
      }
    },
    "chartstyle": {
      "apply": function () {
        const tension = config.app.smooth.value ? 0.4 : 0;
        const mode = config.app.gridmode.value;
        const titles = config.app.axistitle.value;
        const vertical = mode === "vertical" || mode === "both";
        const horizontal = mode === "horizontal" || mode === "both";
        /*  */
        for (const dataset of config.app.variable.data.datasets) dataset.tension = tension;
        for (const key in OPTIONS.scales) {
          if (Object.prototype.hasOwnProperty.call(OPTIONS.scales, key)) {
            const scale = OPTIONS.scales[key];
            if (scale.grid) {
              scale.grid.display = key === "x" ? vertical : horizontal;
              scale.grid.drawOnChartArea = false;
            }
            if (scale.title) scale.title.display = titles;
          }
        }
        /*  */
        if (window.lightchart) window.lightchart.update();
      }
    },
    "freeze": {
      "active": false,
      "suffix": "  ·  frozen",
      "toggle": function () {
        config.app.freeze.active = !config.app.freeze.active;
        document.documentElement.setAttribute("data-frozen", String(config.app.freeze.active));
        /*  */
        const text = config.app.elements.level.textContent.split(config.app.freeze.suffix).join("");
        config.app.elements.level.textContent = config.app.freeze.active ? text + config.app.freeze.suffix : text;
      }
    },
    "layout": {
      "apply": function () {
        let extra = 0;
        /*  */
        if (config.app.showstats.enabled || config.app.showflicker.enabled || config.app.showcontrast.enabled) extra += 36;
        document.documentElement.style.setProperty("--meter-extra", extra + "px");
      },
      "refresh": function () {
        config.app.layout.apply();
        config.app.canvassize.apply();
        if (window.lightchart && document.documentElement.getAttribute("view") !== "settings") window.lightchart.resize();
      }
    },
    "stats": {
      "apply": function () {
        const data = window.lightchart ? window.lightchart.data.datasets[6].data : [];
        const count = data.length;
        let text = '';
        /*  */
        if (count) {
          let sum = 0;
          let min = Infinity;
          let max = -Infinity;
          for (const value of data) {
            sum += value;
            if (value < min) min = value;
            if (value > max) max = value;
          }
          text = "Min " + Math.round(min) + "  |  Avg " + Math.round(sum / count) + "  |  Max " + Math.round(max) + " lum";
        }
        /*  */
        config.app.elements.stats.textContent = text || "—";
      }
    },
    "badge": {
      "last": 0,
      "push": function (value) {
        if (config.port.name === "webapp" || !config.app.showbadge.enabled || !config.app.lightmeter.running) return;
        const now = Date.now();
        /*  */
        if (now - config.app.badge.last < 1000) return;
        config.app.badge.last = now;
        config.storage.write("badge", String(Math.round(value)));
      },
      "clear": function () {
        if (config.port.name === "webapp") return;
        config.app.badge.last = 0;
        config.storage.write("badge", '');
      }
    },
    "snapshot": {
      "save": function () {
        const text = config.app.recorder.header() + (config.app.lightmeter.lastpixel ? config.app.recorder.row(config.app.lightmeter.lastpixel) : '');
        const type = config.app.recorder.format === "csv" ? "text/csv" : "text/plain";
        const blob = new Blob([text], {"type": type});
        const link = document.createElement("a");
        /*  */
        link.setAttribute("href", URL.createObjectURL(blob));
        link.setAttribute("download", "light-meter-snapshot." + config.app.recorder.format);
        document.body.appendChild(link);
        link.click();
        link.remove();
        /*  */
        window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
      },
      "copy": function () {
        const text = config.app.recorder.header("txt") + (config.app.lightmeter.lastpixel ? config.app.recorder.row(config.app.lightmeter.lastpixel, "txt") : '');
        const element = config.app.elements.copysnapshot;
        const done = function () {
          window.clearTimeout(element.timer);
          element.classList.remove("copied");
          void element.offsetWidth;
          element.classList.add("copied");
          element.timer = window.setTimeout(function () {element.classList.remove("copied")}, 900);
        };
        const failure = function () {window.alert("Clipboard is not available!")};
        /*  */
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, failure);
        else failure();
      }
    },
    "flicker": {
      "raf": null,
      "mode": null,
      "samples": [],
      "canvas": null,
      "context": null,
      "reported": 0,
      "idle": function () {
        config.app.flicker.stop();
        config.app.elements.flicker.textContent = "—";
      },
      "stop": function () {
        config.app.elements.flicker.textContent = "—";
        if (config.app.flicker.raf === null) return;
        if (config.app.flicker.mode === "rvfc" && config.app.lightmeter.video.element) {
          config.app.lightmeter.video.element.cancelVideoFrameCallback(config.app.flicker.raf);
        } else if (config.app.flicker.mode === "raf") {
          window.cancelAnimationFrame(config.app.flicker.raf);
        }
        config.app.flicker.raf = null;
      },
      "schedule": function () {
        const element = config.app.lightmeter.video.element;
        /*  */
        if (element && element.requestVideoFrameCallback) {
          config.app.flicker.mode = "rvfc";
          config.app.flicker.raf = element.requestVideoFrameCallback(function () {config.app.flicker.loop()});
        } else {
          config.app.flicker.mode = "raf";
          config.app.flicker.raf = window.requestAnimationFrame(config.app.flicker.loop);
        }
      },
      "start": function () {
        if (!config.app.showflicker.enabled) return;
        config.app.flicker.stop();
        if (!config.app.flicker.canvas) {
          config.app.flicker.canvas = document.createElement("canvas");
          config.app.flicker.canvas.setAttribute("width", "16");
          config.app.flicker.canvas.setAttribute("height", "16");
          config.app.flicker.context = config.app.flicker.canvas.getContext("2d", {"willReadFrequently": true});
        }
        config.app.flicker.samples = [];
        config.app.flicker.reported = 0;
        config.app.flicker.schedule();
      },
      "loop": function () {
        config.app.flicker.raf = null;
        const element = config.app.lightmeter.video.element;
        const alive = config.app.lightmeter.running && config.app.showflicker.enabled && element && element.readyState >= 2;
        /*  */
        if (!alive) {
          config.app.flicker.idle();
          return;
        }
        /*  */
        const context = config.app.flicker.context;
        context.beginPath();
        context.clearRect(0, 0, 16, 16);
        context.drawImage(element, 0, 0, 16, 16);
        /*  */
        const imagedata = context.getImageData(0, 0, 16, 16);
        let sum = 0;
        let count = 0;
        for (let i = 0; i < imagedata.data.length; i += 4) {
          ++count;
          sum += 0.2126 * imagedata.data[i] + 0.7152 * imagedata.data[i + 1] + 0.0722 * imagedata.data[i + 2];
        }
        const now = performance.now();
        const luminance = sum / count;
        const samples = config.app.flicker.samples;
        samples.push({"t": now, "v": luminance});
        while (samples.length && samples[0].t < now - 3000) samples.shift();
        /*  */
        if (now - config.app.flicker.reported > 500) {
          config.app.flicker.reported = now;
          config.app.flicker.report();
        }
        /*  */
        config.app.flicker.schedule();
      },
      "report": function () {
        const samples = config.app.flicker.samples;
        const target = config.app.elements.flicker;
        if (samples.length < 2) {
          target.textContent = "Sampling...";
          return;
        }
        /*  */
        const windowsec = (samples[samples.length - 1].t - samples[0].t) / 1000;
        if (samples.length < 20 || windowsec < 1.5) {
          target.textContent = "Sampling...";
          return;
        }
        /*  */
        let sum = 0;
        const values = [];
        for (const sample of samples) {
          sum += sample.v;
          values.push(sample.v);
        }
        const mean = sum / values.length;
        const sorted = values.slice(0).sort(function (a, b) {return a - b});
        const p95 = sorted[Math.floor(sorted.length * 0.95)];
        const p5 = sorted[Math.floor(sorted.length * 0.05)];
        const modulation = (p95 + p5) > 0 ? (p95 - p5) / (p95 + p5) : 0;
        /*  */
        let crossings = 0;
        for (let i = 1; i < values.length; i++) {
          if ((values[i] - mean) * (values[i - 1] - mean) < 0) crossings++;
        }
        const frequency = windowsec > 0 ? crossings / 2 / windowsec : 0;
        /*  */
        if (modulation < 0.02) {
          target.textContent = "No flicker detected";
        } else if (frequency >= 10 && frequency <= 200) {
          target.textContent = "Flicker ≈ " + frequency.toFixed(1) + " Hz  |  " + Math.round(modulation * 100) + "% mod";
        } else {
          target.textContent = "Unstable signal";
        }
      }
    },
    "contrast": {
      "a": null,
      "b": null,
      "sample": function (which) {
        if (!config.app.lightmeter.running || config.app.lightmeter.lastlum === undefined) {
          config.app.elements.contrastvalue.textContent = "Start the meter first!";
          return;
        }
        /*  */
        config.app.contrast[which] = config.app.lightmeter.lastlum;
        config.app.contrast.apply();
      },
      "clear": function () {
        config.app.contrast.a = null;
        config.app.contrast.b = null;
        config.app.contrast.apply();
      },
      "apply": function () {
        const a = config.app.contrast.a;
        const b = config.app.contrast.b;
        let text = "A " + (a === null ? "—" : Math.round(a)) + "  ·  B " + (b === null ? "—" : Math.round(b));
        /*  */
        if (a !== null && b !== null && a > 0 && b > 0) {
          const max = Math.max(a, b);
          const min = Math.min(a, b);
          const ratio = max / min;
          const diff = Math.round(((max - min) / ((max + min) / 2)) * 100);
          text += "  ·  ratio " + ratio.toFixed(2) + "×  ·  " + diff + "% diff";
        }
        /*  */
        config.app.elements.contrastvalue.textContent = text;
      }
    },
    "wizard": {
      "active": false,
      "sampling": false,
      "samples": [],
      "timer": null,
      "endat": 0,
      "result": null,
      "build": function () {
        const card = document.createElement("div");
        const close = document.createElement("span");
        const title = document.createElement("div");
        const text = document.createElement("p");
        const row = document.createElement("div");
        const input = document.createElement("input");
        const measure = document.createElement("span");
        const progress = document.createElement("p");
        const apply = document.createElement("span");
        const cancel = document.createElement("span");
        /*  */
        card.className = "wizardcard";
        close.className = "wizardclose";
        close.title = "Close the wizard";
        close.textContent = "×";
        close.setAttribute("role", "button");
        close.setAttribute("tabindex", "0");
        close.setAttribute("aria-label", "Close the wizard");
        title.className = "wizardtitle";
        title.textContent = "Lux calibration wizard";
        text.textContent = "Point the camera at a steady, evenly lit surface. Enter the lux value shown on a trusted lux meter, then press Measure. The wizard samples the estimate for 5 seconds and adjusts the lux factor.";
        row.className = "wizardrow";
        input.type = "number";
        input.id = "wizard-value";
        input.min = "1";
        input.max = "1000000";
        input.placeholder = "lux";
        measure.className = "action";
        measure.title = "Sample the estimate for 5 seconds";
        measure.textContent = "Measure";
        measure.setAttribute("role", "button");
        measure.setAttribute("tabindex", "0");
        progress.textContent = " ";
        apply.className = "action";
        apply.title = "Set the lux factor to the computed value";
        apply.textContent = "Apply";
        apply.setAttribute("role", "button");
        apply.setAttribute("tabindex", "0");
        cancel.className = "action";
        cancel.title = "Discard and close the wizard";
        cancel.textContent = "Cancel";
        cancel.setAttribute("role", "button");
        cancel.setAttribute("tabindex", "0");
        /*  */
        row.appendChild(input);
        row.appendChild(measure);
        row.appendChild(apply);
        row.appendChild(cancel);
        card.appendChild(close);
        card.appendChild(title);
        card.appendChild(text);
        card.appendChild(row);
        card.appendChild(progress);
        document.body.appendChild(card);
        /*  */
        config.app.elements.wizardcard = card;
        config.app.elements.wizardclose = close;
        config.app.elements.wizardtext = text;
        config.app.elements.wizardinput = input;
        config.app.elements.wizardmeasure = measure;
        config.app.elements.wizardprogress = progress;
        config.app.elements.wizardapply = apply;
        config.app.elements.wizardcancel = cancel;
      },
      "open": function () {
        config.app.wizard.active = true;
        config.app.wizard.result = null;
        config.app.elements.wizardinput.value = '';
        config.app.elements.wizardprogress.textContent = " ";
        config.app.elements.wizardapply.textContent = "Apply";
        document.documentElement.setAttribute("data-wizard", "true");
        config.app.elements.wizardinput.focus();
      },
      "close": function () {
        if (config.app.wizard.timer) window.clearInterval(config.app.wizard.timer);
        config.app.wizard.timer = null;
        config.app.wizard.active = false;
        config.app.wizard.sampling = false;
        config.app.wizard.samples = [];
        document.documentElement.setAttribute("data-wizard", "false");
      },
      "measure": function () {
        if (!config.app.lightmeter.running || config.app.lightmeter.lastlum === undefined) {
          config.app.elements.wizardprogress.textContent = "Start the meter first!";
          return;
        }
        const reference = parseFloat(config.app.elements.wizardinput.value);
        if (isNaN(reference) || reference < 1 || reference > 1000000) {
          config.app.elements.wizardprogress.textContent = "Enter a lux value between 1 and 1000000!";
          return;
        }
        /*  */
        if (config.app.wizard.timer) window.clearInterval(config.app.wizard.timer);
        config.app.wizard.sampling = true;
        config.app.wizard.samples = [];
        config.app.wizard.endat = Date.now() + 5000;
        config.app.elements.wizardapply.textContent = "Apply";
        config.app.wizard.timer = window.setInterval(config.app.wizard.tick, 100);
      },
      "tick": function () {
        const remaining = (config.app.wizard.endat - Date.now()) / 1000;
        /*  */
        if (remaining <= 0) {
          window.clearInterval(config.app.wizard.timer);
          config.app.wizard.timer = null;
          config.app.wizard.finish();
          return;
        }
        /*  */
        const estimate = config.app.lightmeter.lastlum * config.app.luxfactor.value;
        config.app.wizard.samples.push(estimate);
        config.app.elements.wizardprogress.textContent = "Measuring... " + remaining.toFixed(1) + "s";
      },
      "finish": function () {
        const samples = config.app.wizard.samples;
        const reference = parseFloat(config.app.elements.wizardinput.value);
        config.app.wizard.sampling = false;
        /*  */
        if (samples.length < 25 || isNaN(reference)) {
          config.app.elements.wizardprogress.textContent = "Not enough data, try again!";
          return;
        }
        /*  */
        let sum = 0;
        for (const value of samples) sum += value;
        const measured = sum / samples.length;
        const factor = config.app.luxfactor.value;
        const result = Math.min(Math.max(factor * reference / measured, 0.001), 100000);
        config.app.wizard.result = Number(result.toFixed(4));
        /*  */
        config.app.elements.wizardprogress.textContent = "Measured ≈ " + measured.toFixed(1) + " lx · factor " + factor.toFixed(4) + " → " + config.app.wizard.result.toFixed(4) + ". Press Apply to set.";
      },
      "apply": function () {
        if (config.app.wizard.result === null) {
          config.app.elements.wizardprogress.textContent = "Measure first!";
          return;
        }
        /*  */
        config.app.luxfactor.value = config.app.wizard.result;
        config.app.wizard.close();
      }
    },
    "recorder": {
      "active": false,
      "writer": null,
      "rows": [],
      "picking": false,
      get format () {return config.storage.read("record-format") === "txt" ? "txt" : "csv"},
      "header": function (format) {
        const kind = format || config.app.recorder.format;
        if (kind === "csv") return "time,elapsed,input_luminance,output_luminance,r,g,b\n";
        return "time  +elapsed  in luminance (raw)  out luminance (displayed)  rgb\n";
      },
      "row": function (pixel, format) {
        const now = new Date();
        const kind = format || config.app.recorder.format;
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        const value = function (e) {return isNaN(e) ? "0.0" : e.toFixed(1)};
        const raw = pixel.raw ? pixel.raw.luminance : 0;
        const clock = pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
        const R = Math.round(pixel.rgba.r);
        const G = Math.round(pixel.rgba.g);
        const B = Math.round(pixel.rgba.b);
        /*  */
        if (kind === "csv") {
          return clock + "," + config.app.lightmeter.metrics.duration + "," + value(raw) + "," + value(pixel.luminance) + "," + R + "," + G + "," + B + "\n";
        }
        /*  */
        return clock + "  +" + config.app.lightmeter.metrics.duration + "  in " + value(raw) + " lum  out " + value(pixel.luminance) + " lum  rgb(" + R + ", " + G + ", " + B + ")\n";
      },
      "start": function () {
        if (config.app.recorder.picking || config.app.recorder.active || !config.app.lightmeter.running) return;
        const stamp = new Date();
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        const name = "light-meter-recording-" + stamp.getFullYear() + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) + "-" + pad(stamp.getHours()) + pad(stamp.getMinutes()) + pad(stamp.getSeconds()) + "." + config.app.recorder.format;
        const types = config.app.recorder.format === "csv" ? [{"description": "Recording (CSV)", "accept": {"text/csv": [".csv"]}}] : [{"description": "Recording (TXT)", "accept": {"text/plain": [".txt"]}}];
        /*  */
        if (window.showSaveFilePicker) {
          config.app.recorder.picking = true;
          window.showSaveFilePicker({"suggestedName": name, "types": types}).then(function (handle) {
            return handle.createWritable();
          }).then(function (writer) {
            if (!config.app.lightmeter.running) {
              config.app.recorder.picking = false;
              writer.close().catch(function () {});
              return;
            }
            config.app.recorder.writer = writer;
            config.app.recorder.active = true;
            config.app.recorder.picking = false;
            document.documentElement.setAttribute("data-recording", "true");
            return writer.write(config.app.recorder.header());
          }).catch(function () {config.app.recorder.picking = false});
        } else {
          config.app.recorder.rows = [config.app.recorder.header()];
          config.app.recorder.active = true;
          document.documentElement.setAttribute("data-recording", "true");
        }
      },
      "stop": function () {
        config.app.recorder.active = false;
        document.documentElement.setAttribute("data-recording", "false");
        /*  */
        if (config.app.recorder.writer) {
          const writer = config.app.recorder.writer;
          config.app.recorder.writer = null;
          writer.close().catch(function () {});
        } else if (config.app.recorder.rows.length) {
          const type = config.app.recorder.format === "csv" ? "text/csv" : "text/plain";
          const blob = new Blob(config.app.recorder.rows, {"type": type});
          const link = document.createElement("a");
          /*  */
          config.app.recorder.rows = [];
          link.setAttribute("href", URL.createObjectURL(blob));
          link.setAttribute("download", "light-meter-recording." + config.app.recorder.format);
          document.body.appendChild(link);
          link.click();
          link.remove();
          /*  */
          window.setTimeout(function () {URL.revokeObjectURL(link.href)}, 1000);
        }
      },
      "tick": function (pixel) {
        if (!pixel || !config.app.recorder.active || !config.app.lightmeter.running) return;
        const line = config.app.recorder.row(pixel);
        /*  */
        if (config.app.recorder.writer) {
          config.app.recorder.writer.write(line).catch(function () {config.app.recorder.stop()});
        } else {
          config.app.recorder.rows.push(line);
        }
      }
    },
    "start": function () {
      if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
      if (config.port.name === "popup") config.app.variable.options.layout.padding.bottom = 58;
      /*  */
      config.app.settings.sync();
      config.app.theme.listen();
      config.app.theme.apply(config.app.themedefault.mode);
      config.app.chartstyle.apply();
      /*  */
      if (!config.app.showbadge.enabled && config.storage.read("badge")) config.app.badge.clear();
      /*  */
      if (config.app.session.paused) {
        config.app.lightmeter.running = false;
        config.app.lightmeter.initchart();
        config.app.elements.loader.style.display = "none";
        document.documentElement.setAttribute("data-paused", "true");
        document.documentElement.setAttribute("data-running", "false");
        /*  */
        config.app.badge.clear();
      } else {
        config.app.lightmeter.start();
      }
    },
    "update": {
      "chart": {
        "color": function (e, theme) {
          const color = theme === "light" ? "#262626" : "#ebebeb";
          const rgb = theme === "light" ? "rgb(0 0 0 / 10%)" : "rgb(255 255 255 / 10%)";
          /*  */
          const _update = function (obj) {
            for (const key in obj) {
              if (Object.prototype.hasOwnProperty.call(obj, key)) {
                if (key === "color" && typeof obj[key] === "string") {
                  obj[key] = obj[key].startsWith("rgb") ? rgb : color;
                } else if (typeof obj[key] === "object" && obj[key] !== null) {
                  _update(obj[key]);
                }
              }
            }
          }
          /*  */
          _update(e);
        }
      }
    },
    "lightmeter": {
      "running": false,
      "chartready": false,
      "canvas": null,
      "context": null,
      "started": false,
      "generation": 0,
      "lastlum": undefined,
      "lastpixel": null,
      "metrics": {
        "start": 0,
        "duration": 0,
        "pausedat": null
      },
      "error": async function (e) {
        config.app.lightmeter.running = false;
        config.app.lightmeter.metrics.pausedat = Date.now();
        document.documentElement.setAttribute("data-paused", "false");
        document.documentElement.setAttribute("data-running", "false");
        config.app.elements.loader.style.display = "block";
        /*  */
        config.app.badge.clear();
        config.app.flicker.stop();
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = null;
        /*  */
        config.app.recorder.stop();
        /*  */
        config.app.lightmeter.video.detach();
        if (config.app.lightmeter.video.stream) {
          for (const track of config.app.lightmeter.video.stream.getTracks()) track.stop();
          config.app.lightmeter.video.stream = null;
        }
        /*  */
        if (config.app.lightmeter.video.element) {
          config.app.lightmeter.video.element.pause();
          config.app.lightmeter.video.element.srcObject = null;
        }
        /*  */
        const generation = config.app.lightmeter.generation;
        const denied = e && e.message && e.message.indexOf("denied") !== -1;
        const error = e && (e.name === "NotAllowedError" || e.name === "SecurityError" || denied);
        let permission = null;
        /*  */
        try {
          permission = await navigator.permissions.query({"name": "camera"});
        } catch (e) {}
        /*  */
        if (generation !== config.app.lightmeter.generation) return;
        /*  */
        if (e && e.name === "NotFoundError") {
          config.app.elements.progress.textContent = "No camera found! Please connect a camera and try again.";
        } else if (e && e.name === "NotReadableError") {
          config.app.elements.progress.textContent = "Camera is busy! Please close the other app using it and try again.";
        } else if (error) {
          config.app.elements.progress.textContent = "Camera permission is denied by the system (OS)! Please adjust the permission and try again.";
        } else if (e) {
          config.app.elements.progress.textContent = "Camera error: " + e.message;
        }
        /*  */
        if (permission && permission.state === "denied") {
          config.app.elements.progress.textContent = "Camera permission is denied! Please adjust the permission and try again.";
          /*  */
          if (config.port.name !== "webapp") {
            window.alert("Camera permission is denied!\nPlease adjust the permission and try again.");
            chrome.tabs.create({"url": config.addon.camera, "active": true});
          }
        }
      },
      "initchart": function () {
        const count = config.app.history.count;
        /*  */
        config.app.lightmeter.metrics.start = Date.now();
        config.app.lightmeter.metrics.pausedat = config.app.lightmeter.running ? null : Date.now();
        /*  */
        for (let i = 0; i < count; i++) config.app.variable.data.labels.push((i + 1) + '');
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[0].data.push(165);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[1].data.push(165);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[2].data.push(160.1);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[3].data.push(160);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[4].data.push(155.2);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[5].data.push(155);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[6].data.push(120);
        for (let i = 0; i < count; i++) config.app.variable.data.datasets[7].data.push(120);
        /*  */
        window.lightchart = new Chart(config.app.elements.context, config.app.variable);
        config.app.lightmeter.chartready = true;
        config.app.lightmeter.update();
      },
      "start": async function () {
        config.app.lightmeter.running = true;
        config.app.lightmeter.generation++;
        document.documentElement.setAttribute("data-paused", "false");
        document.documentElement.setAttribute("data-running", "true");
        /*  */
        if (!config.app.lightmeter.chartready) config.app.lightmeter.initchart();
        /*  */
        if (config.app.lightmeter.metrics.pausedat !== null) {
          config.app.lightmeter.metrics.start += Date.now() - config.app.lightmeter.metrics.pausedat;
          config.app.lightmeter.metrics.pausedat = null;
        }
        /*  */
        config.app.elements.loader.style.display = "block";
        config.app.elements.camera.checked = config.app.show.camera;
        config.app.elements.range.value = config.app.precision.factor;
        config.app.elements.video.style.display = config.app.show.camera ? "flex": "none";
        config.app.lightmeter.video.apply();
        config.app.flicker.start();
        /*  */
        const percent = Math.round((config.app.precision.factor / 128) * 100) + '%';
        const info = "inspecting " + config.app.precision.factor + '×' + config.app.precision.factor + " pixels";
        config.app.elements.range.nextElementSibling.value = percent + ' ' + '(' + info + ')';
        /*  */
        if (navigator.mediaDevices) {
          const generation = config.app.lightmeter.generation;
          const guard = function (stream) {
            if (generation !== config.app.lightmeter.generation || !config.app.lightmeter.running) {
              if (stream) stream.getTracks().forEach(function (track) {track.stop()});
              return;
            }
            config.app.lightmeter.video.initialize(stream);
          };
          /*  */
          const failure = function (e) {
            if (generation !== config.app.lightmeter.generation || !config.app.lightmeter.running) return;
            config.app.lightmeter.error(e);
          };
          /*  */
          navigator.mediaDevices.getUserMedia(config.app.lightmeter.video.constraints()).then(guard).catch(failure);
        } else {
          config.app.elements.progress.textContent = "Error! navigator.mediaDevices is not supported!";
        }
      },
      "pause": function () {
        config.app.lightmeter.running = false;
        config.app.lightmeter.generation++;
        config.app.lightmeter.metrics.pausedat = Date.now();
        document.documentElement.setAttribute("data-paused", "true");
        document.documentElement.setAttribute("data-running", "false");
        config.app.elements.loader.style.display = "none";
        /*  */
        config.app.badge.clear();
        config.app.flicker.stop();
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = null;
        /*  */
        config.app.lightmeter.started = false;
        /*  */
        config.app.lightmeter.video.detach();
        if (config.app.lightmeter.video.stream) {
          for (const track of config.app.lightmeter.video.stream.getTracks()) track.stop();
          config.app.lightmeter.video.stream = null;
        }
        /*  */
        if (config.app.lightmeter.video.element) {
          config.app.lightmeter.video.element.pause();
          config.app.lightmeter.video.element.srcObject = null;
        }
      },
      "rebuild": function () {
        const state = {"start": config.app.lightmeter.metrics.start, "pausedat": config.app.lightmeter.metrics.pausedat};
        /*  */
        const count = config.app.history.count;
        const traces = config.app.variable.data.datasets.map(function (dataset) {return dataset.data.slice(0)});
        const keep = Math.min(count, traces[0].length);
        /*  */
        if (window.lightchart) window.lightchart.destroy();
        window.lightchart = null;
        /*  */
        config.app.variable.data.labels.length = 0;
        for (const dataset of config.app.variable.data.datasets) dataset.data.length = 0;
        /*  */
        config.app.lightmeter.chartready = false;
        config.app.lightmeter.initchart();
        /*
          history change: overlay the preserved samples onto the fresh seed
          and pad the front, so the trace survives instead of resetting
        */
        const skip = count - keep;
        config.app.variable.data.datasets.forEach(function (dataset, index) {
          const trace = traces[index];
          for (let i = 0; i < keep; i++) dataset.data[skip + i] = trace[i + trace.length - keep];
        });
        /*  */
        config.app.lightmeter.metrics.start = state.start;
        config.app.lightmeter.metrics.pausedat = state.pausedat;
        config.app.lightmeter.update();
      },
      "video": {
        "stream": null,
        "element": null,
        "onresizeend": function (e) {
          window.removeEventListener("pointermove", config.app.lightmeter.video.onresizemove);
          window.removeEventListener("pointerup", config.app.lightmeter.video.onresizeend);
          window.removeEventListener("pointercancel", config.app.lightmeter.video.onresizeend);
          /*  */
          const box = config.app.elements.video.getBoundingClientRect();
          config.storage.write("video-size", {"width": box.width, "height": box.height});
          config.app.lightmeter.video.gridupdate();
        },
        "onclose": function () {
          config.app.show.camera = false;
          config.app.elements.camera.checked = false;
          config.app.elements.video.style.display = "none";
        },
        "detach": function () {
          if (config.app.lightmeter.video.stream) {
            for (const track of config.app.lightmeter.video.stream.getTracks()) {
              track.removeEventListener("ended", config.app.lightmeter.video.ongone);
              track.removeEventListener("mute", config.app.lightmeter.video.onmute);
            }
          }
        },
        "ongone": function () {
          if (!config.app.lightmeter.running) return;
          config.app.lightmeter.pause();
          document.documentElement.setAttribute("data-paused", "false");
          /*  */
          config.app.elements.progress.textContent = "Camera disconnected! Press play to try again.";
          config.app.elements.loader.style.display = "block";
        },
        "onmute": function () {
          if (!config.app.lightmeter.running) return;
          config.app.lightmeter.pause();
          document.documentElement.setAttribute("data-paused", "false");
          /*  */
          config.app.elements.progress.textContent = "Camera is muted! Unmute it and press play to try again.";
          config.app.elements.loader.style.display = "block";
        },
        "gridupdate": function () {
          const card = config.app.elements.video;
          const width = card.offsetWidth - 24;
          const height = card.offsetHeight - 24;
          const factor = config.app.precision.live !== null ? config.app.precision.live : config.app.precision.factor;
          const mode = config.app.meteringarea.mode;
          const frame = mode === "half" ? 0.5 : (mode === "spot" ? 0.1 : 1);
          const x = width * frame / factor;
          const y = height * frame / factor;
          const insetx = 12 + (width - width * frame) / 2;
          const insety = 12 + (height - height * frame) / 2;
          /*  */
          config.app.elements.videogrid.style.top = insety + "px";
          config.app.elements.videogrid.style.left = insetx + "px";
          config.app.elements.videogrid.style.right = insetx + "px";
          config.app.elements.videogrid.style.bottom = insety + "px";
          config.app.elements.videogrid.style.backgroundSize = x + "px " + y + "px";
          config.app.elements.videogrid.style.display = x >= 10 && y >= 10 ? "block": "none";
          /*  */
          card.style.setProperty("--crop-x", insetx + "px");
          card.style.setProperty("--crop-y", insety + "px");
        },
        "crop": function () {
          const element = config.app.lightmeter.video.element;
          const width = element && element.videoWidth ? element.videoWidth : 1;
          const height = element && element.videoHeight ? element.videoHeight : 1;
          const mode = config.app.meteringarea.mode;
          const frame = mode === "half" ? 0.5 : (mode === "spot" ? 0.1 : 1);
          /*  */
          return {
            "x": Math.round((width - width * frame) / 2),
            "y": Math.round((height - height * frame) / 2),
            "width": Math.max(1, Math.round(width * frame)),
            "height": Math.max(1, Math.round(height * frame))
          };
        },
        "restart": function () {
          if (!config.app.lightmeter.running) return;
          config.app.lightmeter.generation++;
          /*  */
          if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
          config.app.interval.instance = null;
          /*  */
          config.app.lightmeter.video.detach();
          if (config.app.lightmeter.video.stream) {
            for (const track of config.app.lightmeter.video.stream.getTracks()) track.stop();
            config.app.lightmeter.video.stream = null;
          }
          /*  */
          if (config.app.lightmeter.video.element) {
            config.app.lightmeter.video.element.pause();
            config.app.lightmeter.video.element.srcObject = null;
          }
          /*  */
          if (navigator.mediaDevices) {
            const generation = config.app.lightmeter.generation;
            const guard = function (stream) {
              if (generation !== config.app.lightmeter.generation || !config.app.lightmeter.running) {
                if (stream) stream.getTracks().forEach(function (track) {track.stop()});
                return;
              }
              config.app.lightmeter.video.initialize(stream);
            };
            /*  */
            const failure = function (e) {
              if (generation !== config.app.lightmeter.generation || !config.app.lightmeter.running) return;
              config.app.lightmeter.error(e);
            };
            /*  */
            navigator.mediaDevices.getUserMedia(config.app.lightmeter.video.constraints()).then(guard).catch(failure);
          }
        },
        "ongrab": function (e) {
          if (e.button !== 0) return;
          const card = config.app.elements.video;
          const box = card.getBoundingClientRect();
          /*  */
          card.style.transform = "none";
          card.style.left = box.left + "px";
          card.style.top = box.top + "px";
          /*  */
          const frozen = card.getBoundingClientRect();
          const corner = (frozen.right - e.clientX) < 20 && (frozen.bottom - e.clientY) < 20;
          /*  */
          if (corner) config.app.lightmeter.video.onresizestart(e, frozen);
          else config.app.lightmeter.video.ondragstart(e, frozen);
        },
        "onresizestart": function (e, box) {
          config.app.lightmeter.video.resize = {"x": e.clientX, "y": e.clientY, "left": box.left, "top": box.top, "width": box.width, "height": box.height};
          /*  */
          window.addEventListener("pointermove", config.app.lightmeter.video.onresizemove);
          window.addEventListener("pointerup", config.app.lightmeter.video.onresizeend);
          window.addEventListener("pointercancel", config.app.lightmeter.video.onresizeend);
          e.preventDefault();
        },
        "ondragend": function (e) {
          window.removeEventListener("pointermove", config.app.lightmeter.video.ondragmove);
          window.removeEventListener("pointerup", config.app.lightmeter.video.ondragend);
          window.removeEventListener("pointercancel", config.app.lightmeter.video.ondragend);
          /*  */
          const box = config.app.elements.video.getBoundingClientRect();
          config.storage.write("video-position", {"x": box.left, "y": box.top});
        },
        "ondragmove": function (e) {
          const width = config.app.elements.video.offsetWidth;
          const height = config.app.elements.video.offsetHeight;
          /*  */
          const x = Math.min(Math.max(e.clientX - config.app.lightmeter.video.offset.x, 8), window.innerWidth - width - 8);
          const y = Math.min(Math.max(e.clientY - config.app.lightmeter.video.offset.y, 8), window.innerHeight - height - 8);
          /*  */
          config.app.elements.video.style.left = x + "px";
          config.app.elements.video.style.top = y + "px";
        },
        "onresizemove": function (e) {
          const state = config.app.lightmeter.video.resize;
          /*  */
          const width = Math.min(Math.max(state.width + (e.clientX - state.x), 160), window.innerWidth - state.left - 8);
          const height = Math.min(Math.max(state.height + (e.clientY - state.y), 120), window.innerHeight - state.top - 8);
          /*  */
          config.app.elements.video.style.width = width + "px";
          config.app.elements.video.style.height = height + "px";
          config.app.lightmeter.video.gridupdate();
        },
        "ondragstart": function (e, box) {
          config.app.lightmeter.video.offset = {"x": e.clientX - box.left, "y": e.clientY - box.top};
          /*  */
          config.app.elements.video.style.transform = "none";
          window.addEventListener("pointermove", config.app.lightmeter.video.ondragmove);
          window.addEventListener("pointerup", config.app.lightmeter.video.ondragend);
          window.addEventListener("pointercancel", config.app.lightmeter.video.ondragend);
          e.preventDefault();
        },
        "apply": function () {
          const pos = config.storage.read("video-position");
          const size = config.storage.read("video-size");
          const card = config.app.elements.video;
          /*  */
          if (size && typeof size.width === "number" && typeof size.height === "number") {
            card.style.width = Math.min(Math.max(size.width, 160), window.innerWidth - 16) + "px";
            card.style.height = Math.min(Math.max(size.height, 120), window.innerHeight - 16) + "px";
          }
          /*  */
          if (pos && typeof pos.x === "number" && typeof pos.y === "number") {
            const width = card.offsetWidth || 280;
            const height = card.offsetHeight || 210;
            /*  */
            card.style.left = Math.min(Math.max(pos.x, 8), window.innerWidth - width - 8) + "px";
            card.style.top = Math.min(Math.max(pos.y, 8), window.innerHeight - height - 8) + "px";
            card.style.transform = "none";
          } else {
            card.style.left = "50%";
            card.style.top = "50%";
            card.style.transform = "translate(-50%, -50%)";
          }
          /*  */
          card.style.opacity = Math.min(Math.max(parseInt(config.app.opacity.level) || 90, 10), 100) / 100;
          config.app.lightmeter.video.gridupdate();
        },
        "constraints": function () {
          const sizes = {"480": [640, 480], "720": [1280, 720], "1080": [1920, 1080]};
          const video = {};
          /*  */
          if (sizes[config.app.resolution.mode]) {
            video.width = {"ideal": sizes[config.app.resolution.mode][0]};
            video.height = {"ideal": sizes[config.app.resolution.mode][1]};
          }
          /*  */
          if (config.app.facing.mode !== "auto") video.facingMode = {"ideal": config.app.facing.mode};
          /*  */
          return Object.keys(video).length ? {"video": video} : {"video": true};
        },
        "listener": function () {
          if (!config.app.lightmeter.running) return;
          if (!config.app.lightmeter.started) {
            if (config.app.lightmeter.canvas) config.app.lightmeter.canvas.remove();
            delete config.app.lightmeter.context;
            config.app.lightmeter.started = true;
            /*  */
            config.app.lightmeter.canvas = document.createElement("canvas");
            config.app.lightmeter.canvas.setAttribute("width", config.app.precision.factor);
            config.app.lightmeter.canvas.setAttribute("height", config.app.precision.factor);
            config.app.lightmeter.context = config.app.lightmeter.canvas.getContext("2d", {"willReadFrequently": true});
            /*  */
            config.app.lightmeter.video.gridupdate();
            config.app.lightmeter.render();
            config.app.flicker.start();
          }
        },
        "initialize": async function (e) {
          if (!config.app.lightmeter.running) {
            if (e) e.getTracks().forEach(function (track) {track.stop()});
            return;
          }
          /*  */
          config.app.lightmeter.started = false;
          if (e) {
            config.app.lightmeter.video.stream = e;
            for (const track of e.getTracks()) {
              track.addEventListener("ended", config.app.lightmeter.video.ongone);
              track.addEventListener("mute", config.app.lightmeter.video.onmute);
            }
          }
          /*  */
          if (config.app.lightmeter.video.stream) {
            config.app.lightmeter.video.element = document.querySelector("video");
            /*  */
            config.app.lightmeter.video.element.pause();
            config.app.lightmeter.video.element.removeAttribute("src");
            config.app.lightmeter.video.element.removeEventListener("canplay", config.app.lightmeter.video.listener);
            /*  */
            const generation = config.app.lightmeter.generation;
            window.setTimeout(function () {
              if (!config.app.lightmeter.running || generation !== config.app.lightmeter.generation) return;
              /*  */
              config.app.lightmeter.video.element.srcObject = config.app.lightmeter.video.stream;
              const playing = config.app.lightmeter.video.element.play();
              if (playing) playing.catch(function (e) {
                if (generation === config.app.lightmeter.generation) config.app.lightmeter.error(e);
              });
              /*  */
              config.app.lightmeter.video.element.addEventListener("canplay", config.app.lightmeter.video.listener, false);
            }, 100);
          } else {
            config.app.elements.progress.textContent = "An unexpected error occurred!";
          }
        }
      },
      "render": function () {
        if (config.app.interval.instance) window.clearInterval(config.app.interval.instance);
        config.app.interval.instance = window.setInterval(function () {
          const pixel = {
            "count": 0,
            "luminance": 0,
            "rgba": {
              'r': 0, 
              'g': 0, 
              'b': 0
            }
          };
          /*  */
          if (config.app.lightmeter.context && config.app.lightmeter.video.element && config.app.lightmeter.video.element.readyState >= 2) {
            const precision = config.app.lightmeter.canvas.width;
            const crop = config.app.lightmeter.video.crop();
            /*  */
            config.app.lightmeter.context.beginPath();
            config.app.lightmeter.context.clearRect(0, 0, precision, precision);
            config.app.lightmeter.context.drawImage(config.app.lightmeter.video.element, crop.x, crop.y, crop.width, crop.height, 0, 0, precision, precision);
            /*  */
            const imagedata = config.app.lightmeter.context.getImageData(0, 0, precision, precision);
            for (let i = 0; i < imagedata.data.length; i += 4) {
              ++pixel.count;
              /*  */
              const r = imagedata.data[i + 0];
              const g = imagedata.data[i + 1];
              const b = imagedata.data[i + 2];
              /*  */
              pixel.rgba.r += r;
              pixel.rgba.g += g;
              pixel.rgba.b += b;
              pixel.luminance += 0.2126 * r + 0.7152 * g + 0.0722 * b;
            }
            /*  */
            const clamp = function (e) {return Math.min(Math.max(e, 0), 255)};
            const calibration = config.app.calibration.value;
            /*  */
            pixel.raw = {
              "r": pixel.rgba.r / pixel.count,
              "g": pixel.rgba.g / pixel.count,
              "b": pixel.rgba.b / pixel.count,
              "luminance": pixel.luminance / pixel.count
            };
            /*  */
            pixel.rgba.r = clamp(pixel.rgba.r / pixel.count + calibration);
            pixel.rgba.g = clamp(pixel.rgba.g / pixel.count + calibration);
            pixel.rgba.b = clamp(pixel.rgba.b / pixel.count + calibration);
            pixel.luminance = clamp(pixel.luminance / pixel.count + calibration);
          }
          /*  */
          config.app.lightmeter.update(pixel);
        }, config.app.interval.value);
      },
      "readout": function (pixel) {
        const P = Math.round((pixel.luminance / 255) * 100);
        const lux = Math.round(pixel.luminance * config.app.luxfactor.value);
        /*  */
        if (config.app.detail.enabled) {
          config.app.elements.level.textContent = "R:" + Math.round(pixel.rgba.r) + " G:" + Math.round(pixel.rgba.g) + " B:" + Math.round(pixel.rgba.b) + " - Luminance:" + P + "% - ≈" + lux + " lx";
        } else {
          config.app.elements.level.textContent = "Luminance:" + P + "% - ≈" + lux + " lx";
        }
      },
      "update": function (pixel) {
        const anchor = config.app.lightmeter.metrics.pausedat !== null ? config.app.lightmeter.metrics.pausedat : Date.now();
        const elapsed = Math.floor((anchor - config.app.lightmeter.metrics.start) / 1000);
        const seconds = elapsed % 60;
        const minutes = Math.floor(elapsed / 60) % 60;
        const hours = Math.floor(elapsed / 3600);
        const pad = function (e) {return (e < 10 ? "0" : '') + e};
        /*  */
        config.app.lightmeter.metrics.duration = pad(hours) + ":" + pad(minutes) + ":" + pad(seconds);
        config.app.elements.duration.textContent = config.app.lightmeter.metrics.duration;
        /*  */
        if (pixel && pixel.count > 0) {
          const R = Math.round(pixel.rgba.r);
          const G = Math.round(pixel.rgba.g);
          const B = Math.round(pixel.rgba.b);
          const L = Math.round(pixel.luminance);
          /*  */
          config.app.lightmeter.lastpixel = pixel;
          config.app.lightmeter.lastlum = pixel.luminance;
          config.app.elements.loader.style.display = "none";
          /*  */
          if (!config.app.freeze.active) {
            config.app.elements.luminance.textContent = L + " / 255";
            config.app.elements.rgb.textContent = "rgb(" + R + ", " + G + ", " + B + ")";
            config.app.lightmeter.readout(pixel);
            /*  */
            if (config.app.showstats.enabled) config.app.stats.apply();
          }
          /*  */
          document.documentElement.setAttribute("data-alert", config.app.threshold.value > 0 && pixel.luminance >= config.app.threshold.value ? "true" : "false");
          config.app.badge.push(pixel.luminance);
          /*
            R
          */
          window.lightchart.data.datasets[0].data.push(pixel.rgba.r);
          window.lightchart.data.datasets[1].data.push(pixel.rgba.r);
          window.lightchart.data.datasets[0].data.shift();
          window.lightchart.data.datasets[1].data.shift();
          /*
            G
          */
          window.lightchart.data.datasets[2].data.push(pixel.rgba.g);
          window.lightchart.data.datasets[3].data.push(pixel.rgba.g);
          window.lightchart.data.datasets[2].data.shift();
          window.lightchart.data.datasets[3].data.shift();
          /*
            B
          */
          window.lightchart.data.datasets[4].data.push(pixel.rgba.b);
          window.lightchart.data.datasets[5].data.push(pixel.rgba.b);
          window.lightchart.data.datasets[4].data.shift();
          window.lightchart.data.datasets[5].data.shift();
          /*
            L
          */
          window.lightchart.data.datasets[6].data.push(pixel.luminance);
          window.lightchart.data.datasets[7].data.push(pixel.luminance);
          window.lightchart.data.datasets[6].data.shift();
          window.lightchart.data.datasets[7].data.shift();
          /*  */
          config.app.recorder.tick(pixel);
          /*  */
          window.lightchart.update();
        }
      }
    }
  }
};

config.port.connect();

window.addEventListener("load", config.load, false);
window.addEventListener("resize", config.resize.method, false);
