/* مِحرار — قاموس عربي مبني على بنية languages/en.js من editor.md (MIT). */
(function(){
    var factory = function (exports) {
        var lang = {
            name : "ar",
            description : "محرر ماركداون عربي يعمل بدون إنترنت.",
            tocTitle    : "المحتويات",
            toolbar : {
                undo             : "تراجع (Ctrl+Z)",
                redo             : "إعادة (Ctrl+Y)",
                bold             : "عريض",
                del              : "يتوسطه خط",
                italic           : "مائل",
                quote            : "اقتباس",
                ucwords          : "أول حرف من كل كلمة كبير",
                uppercase        : "تحويل النص لأحرف كبيرة",
                lowercase        : "تحويل النص لأحرف صغيرة",
                h1               : "عنوان ١",
                h2               : "عنوان ٢",
                h3               : "عنوان ٣",
                h4               : "عنوان ٤",
                h5               : "عنوان ٥",
                h6               : "عنوان ٦",
                "list-ul"        : "قائمة نقط",
                "list-ol"        : "قائمة أرقام",
                hr               : "خط فاصل",
                link             : "رابط",
                "reference-link" : "رابط مرجعي",
                image            : "صورة",
                code             : "كود سطري",
                "preformatted-text" : "نص منسّق / كتلة كود",
                "code-block"     : "كتلة كود (لغات متعددة)",
                table            : "جدول",
                datetime         : "تاريخ ووقت",
                emoji            : "رموز",
                "html-entities"  : "رموز HTML",
                pagebreak        : "فاصل صفحة",
                watch            : "إيقاف المعاينة الحية",
                unwatch          : "معاينة حية",
                preview          : "معاينة (Shift + ESC للخروج)",
                fullscreen       : "ملء الشاشة (ESC للخروج)",
                clear            : "تفريغ",
                search           : "بحث",
                help             : "مساعدة",
                info             : "عن التطبيق"
            },
            buttons : {
                enter  : "موافق",
                cancel : "إلغاء",
                close  : "إغلاق"
            },
            dialog : {
                link : {
                    title    : "رابط",
                    url      : "العنوان",
                    urlTitle : "الوصف",
                    urlEmpty : "لازم تكتب عنوان الرابط."
                },
                referenceLink : {
                    title    : "رابط مرجعي",
                    name     : "الاسم",
                    url      : "العنوان",
                    urlId    : "المعرّف",
                    urlTitle : "الوصف",
                    nameEmpty: "اسم المرجع ما ينفعش يكون فاضي.",
                    idEmpty  : "لازم تكتب معرّف الرابط المرجعي.",
                    urlEmpty : "لازم تكتب عنوان الرابط المرجعي."
                },
                image : {
                    title    : "صورة",
                    url      : "العنوان",
                    link     : "الرابط",
                    alt      : "الوصف",
                    uploadButton     : "ارفع",
                    imageURLEmpty    : "عنوان الصورة ما ينفعش يكون فاضي.",
                    uploadFileEmpty  : "اختار صورة الأول.",
                    formatNotAllowed : "الصيغة دي مش مسموحة. الصيغ المسموحة:"
                },
                preformattedText : {
                    title             : "نص منسّق / كود",
                    emptyAlert        : "اكتب النص أو الكود الأول.",
                    placeholder       : "اكتب الكود هنا..."
                },
                codeBlock : {
                    title             : "كتلة كود",
                    selectLabel       : "اللغة: ",
                    selectDefaultText : "اختار لغة الكود...",
                    otherLanguage     : "لغات تانية",
                    unselectedLanguageAlert : "اختار لغة الكود.",
                    codeEmptyAlert    : "اكتب الكود الأول.",
                    placeholder       : "اكتب الكود هنا..."
                },
                htmlEntities : {
                    title : "رموز HTML"
                },
                help : {
                    title : "مساعدة"
                }
            }
        };

        exports.defaults.lang = lang;
    };

	if (typeof require === "function" && typeof exports === "object" && typeof module === "object")
    {
        module.exports = factory;
    }
	else if (typeof define === "function")
    {
		if (define.amd) {
			define(["editormd"], function(editormd) {
                factory(editormd);
            });
		} else {
			define(function(require) {
                var editormd = require("../editormd");
                factory(editormd);
            });
		}
	}
	else
	{
        factory(window.editormd);
	}
})();
