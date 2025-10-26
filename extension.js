define(['tslib', '@docsvision/webclient/System/LayoutServices', '@docsvision/web/core/services', '@docsvision/webclient/System/$MessageBox', '@docsvision/webclient/Helpers/MessageBox/MessageBox', '@docsvision/webclient/System/ExtensionManager', '@docsvision/web/components/form/button', '@docsvision/webclient/System/BaseControl', '@docsvision/webclient/System/ControlImpl', '@docsvision/webclient/System/GetBindingResult', '@docsvision/webclient/System/Handler', '@docsvision/webclient/System/Readonly', '@docsvision/webclient/System/Readwrite', 'react'], (function (tslib, LayoutServices, services, $MessageBox, MessageBox, ExtensionManager, button, BaseControl, ControlImpl, GetBindingResult, Handler, Readonly, Readwrite, React) { 'use strict';

    function _interopDefaultLegacy (e) { return e && typeof e === 'object' && 'default' in e ? e : { 'default': e }; }

    var React__default = /*#__PURE__*/_interopDefaultLegacy(React);

    var $Feature1 = services.serviceName(function (x) { return x.feature1; });

    // Все функции, классы и переменные используемые за пределами модуля (т.е. файла)
    // должны экспортироваться (содержать ключевое слово export в объявлении).
    function feature1_action1(sender, e) {
        return tslib.__awaiter(this, void 0, void 0, function () {
            var cardId, feature1;
            return tslib.__generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        cardId = sender.layout.getService(LayoutServices.$CardId);
                        feature1 = sender.layout.getService($Feature1);
                        return [4 /*yield*/, feature1.action1({
                                documentId: cardId
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    }

    var Feature1Handlers = /*#__PURE__*/Object.freeze({
        __proto__: null,
        feature1_action1: feature1_action1
    });

    var ApplicationTripLogic = /** @class */ (function () {
        function ApplicationTripLogic() {
        }
        /**
         * Проверяем поле на наличие заполненного поля "Сумма командировочных"
         * @param layout
         * @param control
         */
        ApplicationTripLogic.prototype.hasNonEmptyField = function (layout) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var tripPay;
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            tripPay = layout.controls.tryGet("number2");
                            if (!(!tripPay || tripPay.params.value == null)) return [3 /*break*/, 2];
                            return [4 /*yield*/, layout.getService($MessageBox.$MessageBox).showError('Поле \'Сумма командировочных\' не заполнено. \n Заполните и повторите сохранение.')];
                        case 1:
                            _a.sent();
                            return [2 /*return*/, false];
                        case 2:
                            if (!(tripPay.params.value < 1.00)) return [3 /*break*/, 4];
                            return [4 /*yield*/, layout.getService($MessageBox.$MessageBox).showError('Поле \'Сумма командировочных\' неверно заполнено. \n Заполните корректно и повторите сохранение.')];
                        case 3:
                            _a.sent();
                            return [2 /*return*/, false];
                        case 4: return [2 /*return*/, true];
                    }
                });
            });
        };
        ApplicationTripLogic.prototype.validateDates = function (layout) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var dateStart, dateEnd, dateStartMillis, dateEndMillis;
                return tslib.__generator(this, function (_a) {
                    dateStart = layout.controls.get("dateTimePicker1");
                    dateEnd = layout.controls.get("dateTimePicker2");
                    dateStartMillis = dateStart.params.value.getTime();
                    dateEndMillis = dateEnd.params.value.getTime();
                    if (!dateStart || !dateEnd) {
                        return [2 /*return*/, false];
                    }
                    if (dateEndMillis - dateStartMillis <= 0) {
                        MessageBox.MessageBox.ShowWarning('Даты командировки введены некорректно.');
                        return [2 /*return*/, false];
                    }
                    return [2 /*return*/, true];
                });
            });
        };
        ApplicationTripLogic.prototype.showCardInfo = function (layout) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                var cardName, dateCreation, dateStart, dateEnd, TripBasis;
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            cardName = layout.controls.get("documentName");
                            dateCreation = layout.controls.get("dateTimePicker3");
                            dateStart = layout.controls.get("dateTimePicker1");
                            dateEnd = layout.controls.get("dateTimePicker2");
                            TripBasis = layout.controls.get("textArea1");
                            return [4 /*yield*/, layout.getService($MessageBox.$MessageBox).showInfo("\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435: " + cardName.params.value + "/n" + ("\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F: " + dateCreation.params.value.toLocaleDateString('ru-RU')) +
                                    ("\u041F\u0435\u0440\u0438\u043E\u0434 \u043A\u043E\u043C\u0430\u043D\u0434\u0438\u0440\u043E\u0432\u043A\u0438: \u0441 " + dateStart.params.value.toLocaleDateString('ru-RU') + " \u043F\u043E " + dateEnd.params.value.toLocaleDateString('ru-RU') + " \n") + ("\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0434\u043B\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0438\u0440\u043E\u0432\u043A\u0438: " + TripBasis.params.value))];
                        case 1:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            });
        };
        return ApplicationTripLogic;
    }());

    /**
     * Событие перед сохранением карточки
     * @param layout
     * @param args
     */
    // Все функции, классы и переменные используемые за пределами модуля (т.е. файла)
    // должны экспортироваться (содержать ключевое слово export в объявлении).
    function ddApplicationTrip_cardSaving(layout, args) {
        return tslib.__awaiter(this, void 0, void 0, function () {
            var logic, filled;
            return tslib.__generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!layout) {
                            return [2 /*return*/];
                        }
                        logic = new ApplicationTripLogic();
                        args.wait;
                        return [4 /*yield*/, logic.hasNonEmptyField(layout)];
                    case 1:
                        filled = _a.sent();
                        if (!filled) {
                            args.cancel();
                            return [2 /*return*/];
                        }
                        args.accept();
                        return [2 /*return*/];
                }
            });
        });
    }
    function ddApplicationTrip_dates(sender, e) {
        return tslib.__awaiter(this, void 0, void 0, function () {
            var logic, valid;
            return tslib.__generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        logic = new ApplicationTripLogic();
                        return [4 /*yield*/, logic.validateDates(sender.layout)];
                    case 1:
                        valid = _a.sent();
                        if (!valid) {
                            sender.params.value = e.oldValue;
                        }
                        return [2 /*return*/];
                }
            });
        });
    }
    function ddApplicationTrip_showCardInfo(btn) {
        return tslib.__awaiter(this, void 0, void 0, function () {
            var logic;
            return tslib.__generator(this, function (_a) {
                logic = new ApplicationTripLogic();
                logic.showCardInfo(btn.layout);
                return [2 /*return*/];
            });
        });
    }

    var ApplicationTripEventHandlers = /*#__PURE__*/Object.freeze({
        __proto__: null,
        ddApplicationTrip_cardSaving: ddApplicationTrip_cardSaving,
        ddApplicationTrip_dates: ddApplicationTrip_dates,
        ddApplicationTrip_showCardInfo: ddApplicationTrip_showCardInfo
    });

    var Feature1Service = /** @class */ (function () {
        function Feature1Service(services) {
            this.services = services;
        }
        Feature1Service.prototype.action1 = function (request) {
            return tslib.__awaiter(this, void 0, void 0, function () {
                return tslib.__generator(this, function (_a) {
                    return [2 /*return*/, this.services.requestManager.post("api/Feature1/Action1", JSON.stringify(request))];
                });
            });
        };
        return Feature1Service;
    }());

    /**
     * Содержит публичные свойства элемента управления [Control1]{@link Control1}.
     */
    var Control1Params = /** @class */ (function (_super) {
        tslib.__extends(Control1Params, _super);
        function Control1Params() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            /** Стандартный CSS класс со стилями элемента управления. */
            _this.standardCssClass = "control-1";
            return _this;
        }
        tslib.__decorate([
            Readonly.r
        ], Control1Params.prototype, "standardCssClass", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "number", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "doubleNumber", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "text", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "largeText", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "localizedText", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "flag", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "id", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "value", void 0);
        tslib.__decorate([
            Readwrite.rw
        ], Control1Params.prototype, "services", void 0);
        return Control1Params;
    }(BaseControl.BaseControlParams));
    /** Реализация элемента управления Control1 */
    var Control1 = /** @class */ (function (_super) {
        tslib.__extends(Control1, _super);
        function Control1() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.onClickHandler = function (e) { return tslib.__awaiter(_this, void 0, void 0, function () {
                return tslib.__generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, this.state.services.feature1.action1({
                                documentId: this.state.services.cardId
                            })];
                        case 1:
                            _a.sent();
                            return [4 /*yield*/, this.state.services.layout.reloadFromServer()];
                        case 2:
                            _a.sent();
                            return [2 /*return*/];
                    }
                });
            }); };
            return _this;
        }
        /** Вызывается до рендеринга и до вызова хандлеров, но после инициализации сервисов. */
        Control1.prototype.construct = function () {
        };
        /** Вызывается до рендеринга, но после вызова хандлеров и инициализации сервисов. */
        Control1.prototype.prepare = function () {
        };
        /** Вызывается после отображения контрола в DOM браузера */
        Control1.prototype.init = function () {
        };
        /**
         * Вызывается перед удалением контрола из DOM браузера
         */
        Control1.prototype.deinit = function () {
        };
        Control1.prototype.createParams = function () {
            return new Control1Params();
        };
        Control1.prototype.createImpl = function () {
            return new ControlImpl.ControlImpl(this.props, this.state, this.renderControl.bind(this));
        };
        Object.defineProperty(Control1.prototype, "binding", {
            // Получение значения поля карточки
            set: function (binding) {
                this.state.value = binding === null || binding === void 0 ? void 0 : binding.value;
                this.state.binding = binding;
            },
            enumerable: false,
            configurable: true
        });
        // Сохранение значения поля карточки
        Control1.prototype.getBindings = function () {
            // Первый параметр - значение IBindingResult, полученное с сервера
            // Второй параметр - текущее значение, которое мы хотим сохранить
            // Третий параметр - имя свойства контрола, содержащего отображамое имя значения для записи в историю карточки.
            return [GetBindingResult.getBindingResult(this.state.binding, this.state.value, function () { return Handler.at(Control1Params).text; })];
        };
        Control1.prototype.renderControl = function () {
            return (React__default["default"].createElement(button.Button, { onClick: this.onClickHandler, tabIndex: this.controlImpl.getTabIndex(), title: this.state.largeText, stretchWidth: false, className: "system-card-button" }, this.state.text));
        };
        tslib.__decorate([
            Handler.handler("binding")
        ], Control1.prototype, "binding", null);
        return Control1;
    }(BaseControl.BaseControl));

    // Главная входная точка всего расширения
    // Данный файл должен импортировать прямо или косвенно все остальные файлы, 
    // чтобы rollup смог собрать их все в один бандл.
    // Регистрация расширения позволяет корректно установить все
    // обработчики событий, сервисы и прочие сущности web-приложения.
    ExtensionManager.extensionManager.registerExtension({
        name: "Another web extension",
        version: "1.0",
        globalEventHandlers: [Feature1Handlers, ApplicationTripEventHandlers],
        layoutServices: [
            services.Service.fromFactory($Feature1, function (services) { return new Feature1Service(services); })
        ],
        controls: [
            { controlTypeName: "Control1", constructor: Control1 }
        ]
    });

}));
//# sourceMappingURL=extension.js.map
