/**
 * @since 0.1.0-alpha
 *
 * @packageDocumentation
 */
/*!
 * @maddimathon/design-system-utilities@0.4.6
 * @license MIT
 */
import { deleteUndefinedProps, mergeArgs, mergeArgsAsync, } from '@maddimathon/utility-typescript';
import { objectGenerator, objectGeneratorAsync } from '../../01-utilities/objectGenerator.js';
import { objectKeySort_Tokens } from '../../01-utilities/objectKeySort_Tokens.js';
import { AbstractTokens } from '../abstract/AbstractTokens.js';
/**
 * Generates a complete token object for the design system.
 *
 * @since 0.1.0-alpha
 */
export class Tokens_CSS_Style extends AbstractTokens {
    data;
    /**
     * Builds style tokens faster.
     *
     * @since 0.1.0-beta
     */
    static async build(partial = {}) {
        return Tokens_CSS_Style.buildData(partial).then((data) => new Tokens_CSS_Style(data));
    }
    /**
     * Builds style tokens data faster.
     *
     * @since 0.1.0-beta
     */
    static async buildData(partial = {}) {
        const defaults = {
            blockquote: {
                'flow-margin': {
                    self: 'margins-flow-firm-large',
                },
            },
            form: {
                $: {
                    'flow-margin': {
                        self: 'margins-flow-large',
                    },
                },
                search: {
                    'flow-margin': {
                        self: 'margins-flow-firm',
                    },
                },
            },
            hr: {
                border: {
                    width: '200',
                },
                color: 'ui-primary',
                'flow-margin': {
                    self: 'margins-flow-firm',
                },
            },
            label: {
                'flow-margin': {
                    self: 'margins-flow',
                },
            },
            logo: {
                color: 'text-primary',
                'flow-margin': {
                    self: 'margins-flow-firm',
                },
            },
            selection: {
                background: {
                    opacity: {
                        low: '65%',
                        average: '85%',
                        high: '95%',
                    },
                },
            },
            table: {
                'flow-margin': {
                    self: 'margins-flow-firm-large',
                },
            },
        };
        return Promise.all([
            Tokens_CSS_Style.iconStyle(partial.icon).then(async (icon) => [
                await Tokens_CSS_Style.alertStyle(icon, partial.alert),
                icon,
            ]),
            objectGeneratorAsync([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], async (hdg) => Tokens_CSS_Style.headingStyle(hdg, partial.heading?.[hdg])).then(async (hdgs) => ({
                ...hdgs,
                unstyled: await Tokens_CSS_Style.headingStyle('unstyled', partial.heading?.unstyled),
            })),
            Tokens_CSS_Style.widgetStyle(partial.widget),
        ]).then(async ([[alert, icon], heading, widget]) => {
            const [button, flowMargin, input, link, linkCard, subheading, toggle, backdrop,] = await Promise.all([
                Tokens_CSS_Style.buttonStyle(icon, partial.button),
                Tokens_CSS_Style.flowMargins({
                    $: '400',
                    large: '600',
                    small: '300',
                    button: {
                        $: '300',
                        touch: '400',
                    },
                }, partial?.['flow-margin']),
                Tokens_CSS_Style.inputStyle(partial.input),
                mergeArgsAsync({
                    focus: {
                        offset: '200',
                    },
                    icon: {
                        buffer: icon.inline.buffer,
                        font: icon.font,
                        pseudo: icon.pseudo,
                        'vertical-align': icon['vertical-align'],
                    },
                    underline: {
                        offset: '600',
                        thickness: '100',
                    },
                }, partial.link, true),
                Tokens_CSS_Style.linkCardStyle(alert, partial['link-card']),
                objectGeneratorAsync([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'unstyled'], async (hdg) => Tokens_CSS_Style.subheadingStyle(hdg, heading, partial.subheading?.[hdg])),
                Tokens_CSS_Style.toggleStyle(heading, icon, widget, partial.toggle),
                Tokens_CSS_Style.backdropStyle(partial.backdrop),
            ]);
            return {
                alert,
                backdrop,
                blockquote: mergeArgs(defaults.blockquote, partial.blockquote, true),
                button,
                'flow-margin': flowMargin,
                form: mergeArgs(defaults.form, partial.form, true),
                heading,
                hr: mergeArgs(defaults.hr, partial.hr, true),
                icon,
                input,
                label: mergeArgs(defaults.label, partial.label, true),
                link,
                'link-card': linkCard,
                logo: mergeArgs(defaults.logo, partial.logo, true),
                selection: mergeArgs(defaults.selection, partial.selection, true),
                subheading,
                table: mergeArgs(defaults.table, partial.table, true),
                toggle,
                widget,
            };
        });
    }
    /**
     * @since 0.1.0-beta
     */
    static async alertStyle(iconStyles, partial = {}) {
        const headingMaker = (num) => {
            const style = {
                'background-color': 'background-primary',
                margin: {
                    block: {
                        start: 0.09375,
                        end: 0,
                    },
                },
            };
            // returns
            if (num === 'unstyled') {
                return {
                    'background-color': partial.heading?.[num]?.['background-color'] ?? style['background-color'],
                    margin: {
                        block: {
                            start: partial.heading?.[num]?.margin?.block.start ?? style.margin.block.start,
                            end: partial.heading?.[num]?.margin?.block.end ?? style.margin.block.end,
                        },
                    },
                };
            }
            if (num >= 1) {
                style.margin.block.start = 0.125;
            }
            // if ( num >= 2 ) {
            // }
            if (num >= 3) {
                style.margin.block.start = 0.0625;
            }
            if (num >= 4) {
                style.margin.block.start = 0.0625;
            }
            if (num >= 5) {
                style.margin.block.start = 0.09375;
            }
            if (num >= 6) {
                style.margin.block.start = 0.125;
            }
            if (num >= 7) {
                style.margin.block.start = 0.0625;
                style['background-color'] = 'background-secondary';
            }
            // if ( num >= 8 ) {
            // }
            if (num >= 9) {
                style.margin.block.start = 0.09375;
                style['background-color'] = 'background-grey';
            }
            // if ( num >= 10 ) {
            // }
            return {
                'background-color': partial.heading?.[num]?.['background-color'] ?? style['background-color'],
                margin: {
                    block: {
                        start: partial.heading?.[num]?.margin?.block.start ?? style.margin.block.start,
                        end: partial.heading?.[num]?.margin?.block.end ?? style.margin.block.end,
                    },
                },
            };
        };
        const heading = mergeArgs(objectGenerator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'unstyled'], headingMaker), deleteUndefinedProps(partial.heading ?? {}), true);
        return mergeArgs({
            background: 'background-primary',
            border: {
                color: 'ui-primary',
                radius: 0,
                style: 'solid',
                width: '200',
            },
            color: 'text-primary',
            'flow-margin': {},
            gap: {
                block: 0,
                inline: '300',
            },
            heading,
            headline: {
                font: {
                    size: 'heading-7',
                    style: 'normal',
                    weight: '600',
                },
                'line-height': '200',
                margin: {
                    block: {
                        start: 0.1875,
                        end: 0,
                    },
                },
            },
            icon: {
                color: 'ui-primary',
                size: {
                    $: iconStyles.size.$,
                    large: iconStyles.size.large,
                },
            },
            'line-height': '300',
            padding: {
                block: '300',
                inline: '300',
            },
        }, {
            ...partial,
            'flow-margin': await this.flowMargins({
                $: '300',
                large: '400',
                small: '200',
                button: {
                    $: '200',
                    touch: '300',
                },
                self: 'margins-flow-firm',
            }, partial['flow-margin']),
            heading,
        }, true);
    }
    /**
     * @since 0.1.0-beta
     */
    static async backdropStyle(partial) {
        const defaults = {
            background: {
                before: {
                    $: 'background',
                },
                after: {
                    $: 'link',
                    hover: 'link-hover',
                },
            },
            filter: 'blur(1rem)',
            opacity: {
                before: '62.5%',
                after: '18.75%',
            },
        };
        const background = typeof partial?.background === 'string'
            ? {
                before: {
                    $: partial?.background,
                },
            }
            : partial?.background
                ? {
                    before: partial?.background?.before ?? defaults.background.before,
                    ...partial?.background,
                }
                : defaults.background;
        const background_before = typeof background.before === 'string'
            ? {
                $: background.before
            }
            : {
                $: background.before?.$ ?? defaults.background.before.$,
                ...background.before
            };
        const background_after = typeof background.after === 'string'
            ? {
                $: background.after
            }
            : background.after?.$
                ? {
                    $: background.after?.$,
                    ...background.after
                }
                : undefined;
        return mergeArgsAsync(defaults, {
            ...partial,
            background: deleteUndefinedProps({
                before: background_before,
                after: background_after,
            }),
            opacity: typeof partial?.opacity === 'string'
                ? {
                    before: partial?.opacity,
                }
                : partial?.opacity
                    ? {
                        before: partial?.opacity?.before ?? defaults.opacity.before,
                        ...partial?.opacity,
                    }
                    : defaults.opacity,
        }, false);
    }
    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta — Added partial param.
     */
    static async buttonStyle(iconStyles, partial) {
        const style = mergeArgs({
            border: {
                radius: 0,
                style: 'solid',
                width: '100',
            },
            display: 'block',
            'flow-margin': {
                self: 'margins-flow-firm',
            },
            focus: {
                offset: '400',
            },
            font: {
                size: 'normal',
                style: 'normal',
                weight: '500',
            },
            // gap: {
            //     block: '300',
            //     inline: '200',
            // },
            icon: {
                buffer: {
                    $: iconStyles.inline.buffer.$,
                    start: 2,
                    end: 0,
                },
                embedded: {
                    bottom: '0.0625em',
                },
                font: {
                    top: iconStyles.font.top,
                },
                pseudo: {
                    top: iconStyles.pseudo.top,
                },
                size: {
                    font: iconStyles.size.font,
                    pseudo: iconStyles.size.pseudo,
                },
                'vertical-align': 'middle',
            },
            'letter-spacing': 'normal',
            'line-height': '100',
            padding: {
                block: '200',
                inline: '300',
            },
            'text-transform': 'none',
            width: 'fit-content',
        }, partial?.$, true);
        return {
            $: style,
            disabled: mergeArgs({
                border: {
                    radius: style.border.radius,
                    style: 'dashed',
                },
                font: {
                    weight: style.font.weight,
                    style: 'italic',
                },
                'letter-spacing': style['letter-spacing'],
                'text-transform': style['text-transform'],
            }, partial?.disabled ?? {}, true),
            inline: mergeArgs({
                border: {
                    radius: style.border.radius,
                    style: style.border.style,
                },
                focus: {
                    offset: style.focus.offset,
                },
                font: {
                    weight: style.font.weight,
                    size: 'smaller-1',
                    style: style.font.style,
                },
                // gap: {
                //     block: style.gap.block,
                //     inline: style.gap.inline,
                // },
                icon: {
                    buffer: {
                        $: style.icon.buffer.$,
                        start: style.icon.buffer.start,
                        end: style.icon.buffer.end,
                    },
                    embedded: style.icon.embedded,
                    font: style.icon.font,
                    pseudo: style.icon.pseudo,
                    size: {
                        font: style.icon.size.font,
                        pseudo: style.icon.size.pseudo,
                    },
                    'vertical-align': style.icon['vertical-align'],
                },
                'letter-spacing': style['letter-spacing'],
                'line-height': style['line-height'],
                padding: {
                    block: style.padding.block,
                    inline: style.padding.inline,
                },
                'text-transform': style['text-transform'],
                width: style.width,
                'vertical-align': 'baseline',
            }, partial?.inline ?? {}, true),
        };
    }
    /**
     * @since 0.3.0
     */
    static async flowMargins(defaults, partial) {
        const default_button = typeof defaults.button === 'object'
            ? defaults.button
            : {
                $: defaults.button,
            };
        const partial_button = typeof partial?.button === 'object'
            ? partial?.button
            : {
                $: partial?.button,
            };
        return mergeArgs(defaults, {
            ...partial,
            button: {
                $: partial_button.$ ?? default_button.$ ?? '200',
                touch: partial_button.touch ?? default_button.touch ?? partial?.$ ?? defaults.$ ?? '400',
            },
        }, true);
    }
    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta — Added partial param.
     */
    static async headingStyle(heading, partial) {
        const headingAsNum = (typeof heading === 'number' && heading >= 1) ? heading : 11;
        const style = {
            font: {
                family: 'heading',
                style: 'normal',
                weight: '600',
            },
            'letter-spacing': 'normal',
            'line-height': '400',
            'text-transform': 'none',
            margin: {
                block: {
                    start: '600',
                },
            },
            padding: {
                block: {
                    start: 0,
                    end: '0.0625em',
                },
            },
        };
        // returns
        if (heading === 'unstyled') {
            return mergeArgs({
                color: 'text-primary',
                font: {
                    ...style.font,
                    family: 'body',
                    size: 'bigger-1',
                },
                'flow-margin': {
                    self: 'margins-flow-large',
                },
                'letter-spacing': style['letter-spacing'],
                'line-height': '300',
                'text-transform': style['text-transform'],
                padding: style.padding,
            }, partial, true);
        }
        if (headingAsNum >= 1) {
            style.font.weight = '900';
            style['line-height'] = 1.1;
            style.margin.block.start = '800';
        }
        if (headingAsNum >= 2) {
            style.font.weight = '800';
            style['line-height'] = '100';
        }
        if (headingAsNum >= 3) {
            style.font.weight = '700';
            style['line-height'] = '200';
        }
        if (headingAsNum >= 4) {
            style.font.style = 'italic';
            style.margin.block.start = '600';
        }
        if (headingAsNum >= 5) {
            style.font.weight = '600';
            style.font.style = 'italic';
        }
        if (headingAsNum >= 6) {
            style.font.weight = '500';
        }
        if (headingAsNum >= 7) {
            style.font.weight = '500';
            style.font.style = 'normal';
            style['line-height'] = '400';
        }
        if (headingAsNum >= 8) {
            style.font.style = 'italic';
        }
        if (headingAsNum >= 9) {
            style.margin.block.start = '500';
        }
        return mergeArgs(style, partial, true);
    }
    /**
     * @since 0.1.0-beta
     */
    static async subheadingStyle(subheading, headingStyles, partial) {
        const subheadingAsNum = (typeof subheading === 'number' && subheading >= 1) ? subheading : 11;
        const style = {
            color: 'text-grey',
            font: {
                size: subheadingAsNum > 6 ? 'smaller-1' : 'normal',
                style: 'italic',
            },
            icon: {
                color: 'ui-grey',
            },
            'letter-spacing': 'normal',
            'text-transform': 'none',
        };
        if (subheadingAsNum === 1) {
            style.font = {
                ...style.font,
                size: 'heading-6',
                weight: headingStyles.unstyled.font.weight,
            };
            style['line-height'] = headingStyles[6]['line-height'];
            style.margin = {
                block: {
                    start: '200',
                },
            };
            style.padding = {
                block: {
                    start: 0,
                    end: headingStyles[6].padding.block.end,
                },
            };
        }
        return mergeArgs(style, partial, true);
    }
    /**
     * @since 0.1.0-beta
     */
    static async iconStyle(partial) {
        return mergeArgs({
            color: 'ui',
            font: {
                top: '0.15625em',
            },
            inline: {
                buffer: {
                    $: '0.25em',
                    start: 1,
                    end: 0.125,
                },
                'line-height': 1,
            },
            pseudo: {
                top: '-0.0625em',
            },
            size: {
                $: '1.25em',
                large: '2em',
                font: '1em',
                pseudo: '1em',
            },
            'vertical-align': 'middle',
        }, partial, true);
    }
    /**
     * @since 0.1.0-beta
     */
    static async inputStyle(partial) {
        const style = mergeArgs({
            border: {
                radius: 0,
                style: 'solid',
                width: '100',
            },
            'flow-margin': {
                self: 'margins-flow-firm',
            },
            focus: {
                offset: '400',
            },
            icons: {
                'letter-spacing': 'normal',
                offset: {
                    block: {
                        start: '0.5em',
                        end: '0em',
                    },
                },
            },
            label: {
                font: {
                    style: 'normal',
                    weight: '500',
                },
                'line-height': '200',
            },
            'line-height': '300',
            padding: {
                block: '200',
                inline: '300',
            },
            placeholder: {
                font: {
                    style: 'italic',
                },
                opacity: {
                    low: '65%',
                    average: '75%',
                },
            },
        }, partial?.$ ?? {}, true);
        const disabled = {
            ...partial?.disabled,
            border: {
                radius: style.border.radius,
                style: 'dashed',
                ...partial?.disabled?.border,
            },
        };
        const readonly = {
            ...partial?.readonly,
            border: {
                radius: style.border.radius,
                style: style.border.style,
                ...partial?.readonly?.border,
            },
        };
        return {
            $: style,
            file: {
                padding: {
                    ...style.padding,
                    ...partial?.file?.padding,
                },
            },
            disabled,
            readonly,
        };
    }
    /**
     * @since 0.3.0
     */
    static async linkCardStyle(alertStyles, partial) {
        const inputColours = {
            background: partial?.background ?? {},
            border: partial?.border?.color ?? {},
            heading: partial?.heading?.color ?? {},
            subheading: partial?.subheading?.color ?? {},
        };
        const allColours_default = (inputColours.background.$
            && inputColours.border.$
            && inputColours.heading.$
            && inputColours.subheading.$)
            ? {
                background: inputColours.background.$,
                border: inputColours.border.$,
                heading: inputColours.heading.$,
                subheading: inputColours.subheading.$,
            }
            : {
                background: 'background-bright',
                border: 'ui-grey',
                heading: 'link',
                subheading: 'text-grey',
            };
        const allColours_hover = (inputColours.background.hover
            && inputColours.border.hover
            && inputColours.heading.hover
            && inputColours.subheading.hover)
            ? {
                background: inputColours.background.hover,
                border: inputColours.border.hover,
                heading: inputColours.heading.hover,
                subheading: inputColours.subheading.hover,
            }
            : {
                background: 'background-alt',
                border: 'link-ui-hover',
                heading: 'link-hover',
                subheading: 'link-hover',
            };
        const allColours_active = (inputColours.background.active
            && inputColours.border.active
            && inputColours.heading.active
            && inputColours.subheading.active)
            ? {
                background: inputColours.background.active,
                border: inputColours.border.active,
                heading: inputColours.heading.active,
                subheading: inputColours.subheading.active,
            }
            : {
                background: 'background-alt',
                border: 'link-ui-active',
                heading: 'link-active',
                subheading: 'link-active',
            };
        const flowMargin = await Tokens_CSS_Style.flowMargins({
            $: alertStyles['flow-margin'].$,
            button: alertStyles['flow-margin'].button,
            large: alertStyles['flow-margin'].large,
            small: alertStyles['flow-margin'].small,
            self: 'margins-flow-large',
        }, partial?.['flow-margin'] ?? {});
        return {
            background: {
                $: allColours_default.background,
                hover: allColours_hover.background,
                active: allColours_active.background,
            },
            border: {
                color: {
                    $: allColours_default.border,
                    hover: allColours_hover.border,
                    active: allColours_active.border,
                },
                radius: partial?.border?.radius ?? alertStyles.border.radius,
                style: partial?.border?.style ?? alertStyles.border.style,
                width: partial?.border?.width ?? alertStyles.border.width,
            },
            heading: {
                ...partial?.heading,
                color: {
                    $: allColours_default.heading,
                    hover: allColours_hover.heading,
                    active: allColours_active.heading,
                },
            },
            'flow-margin': flowMargin,
            'line-height': partial?.['line-height'] ?? alertStyles['line-height'],
            padding: {
                block: partial?.padding?.block ?? '400',
                inline: partial?.padding?.inline ?? partial?.padding?.block ?? '400',
            },
            subheading: {
                ...partial?.subheading,
                color: {
                    $: allColours_default.subheading,
                    hover: allColours_hover.subheading,
                    active: allColours_active.subheading,
                },
            },
        };
    }
    /**
     * @since 0.1.0-beta
     */
    static async toggleStyle(headingStyles, iconStyles, widgetStyles, partial = {}) {
        const flowMargin = await this.flowMargins({
            $: widgetStyles['flow-margin'].$,
            small: widgetStyles['flow-margin'].small,
            large: widgetStyles['flow-margin'].large,
            button: widgetStyles['flow-margin'].button,
        }, partial?.['flow-margin']);
        const content = {
            background: partial.content?.background ?? widgetStyles.background,
            border: {
                radius: {
                    $: partial.content?.border?.radius?.$ ?? widgetStyles.border.radius,
                    top: partial.content?.border?.radius?.top ?? widgetStyles.border.radius,
                },
                style: {
                    $: partial.content?.border?.style?.$ ?? 'dotted',
                    ...partial.content?.border?.style,
                },
                width: partial.content?.border?.width ?? widgetStyles.border.width,
            },
            'line-height': partial.content?.['line-height'] ?? widgetStyles['line-height'],
            padding: {
                block: partial.content?.padding?.block ?? widgetStyles.padding.block,
                inline: partial.content?.padding?.inline ?? widgetStyles.padding.inline,
            },
        };
        const _control_marginBlockEnd = partial.control?.$?.margin?.block?.end ?? '100';
        const control = {
            $: {
                margin: {
                    block: {
                        start: partial.control?.$?.margin?.block?.start ?? 0,
                        end: _control_marginBlockEnd,
                    },
                },
                padding: {
                    block: {
                        start: partial.control?.$?.padding?.block?.start ?? 0,
                        end: partial.control?.$?.padding?.block?.end ?? 0,
                    },
                },
            },
            heading: mergeArgs(objectGenerator([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], (num) => ({
                ...partial.control?.heading?.[num],
                margin: {
                    block: {
                        end: partial.control?.$?.margin?.block?.end ?? _control_marginBlockEnd,
                    },
                    ...partial.control?.heading?.[num]?.margin,
                },
            })), deleteUndefinedProps(partial.control?.heading ?? {}), true),
        };
        return {
            content,
            control,
            'flow-margin': {
                ...flowMargin,
                self: partial?.['flow-margin']?.self ?? 'margins-flow-firm',
            },
            icon: {
                buffer: {
                    start: 0,
                    end: '0.25em',
                },
                size: iconStyles.size.pseudo,
                'vertical-align': 'middle',
            },
            nav: {
                content: {
                    background: partial.nav?.content?.background ?? partial.nav?.title?.background ?? 'background',
                    border: {
                        width: partial.nav?.content?.border?.width ?? content.border.width,
                    },
                },
                title: {
                    background: partial.nav?.title?.background ?? content.background,
                },
            },
        };
    }
    /**
     * @since 0.1.0-beta
     */
    static async widgetStyle(partial) {
        return {
            background: partial?.background ?? 'background-grey',
            border: mergeArgs({
                color: 'ui-grey',
                radius: 0,
                style: 'solid',
                width: '200',
            }, partial?.border ?? {}, true),
            'line-height': partial?.['line-height'] ?? '300',
            'flow-margin': await this.flowMargins({
                $: '300',
                large: '500',
                small: '200',
            }, partial?.['flow-margin']),
            padding: mergeArgs({
                block: '400',
                inline: '400',
            }, partial?.padding ?? {}, true),
        };
    }
    static get default() {
        return Tokens_CSS_Style.buildData();
    }
    constructor(data) {
        super();
        this.data = data;
    }
    toJSON() {
        return this.data;
    }
    toScssVars() {
        return objectKeySort_Tokens({
            ...this.data,
            presetOpacities: [
                this.data.selection.background.opacity.low,
                this.data.selection.background.opacity.average,
                this.data.selection.background.opacity.high,
            ],
        }, true);
    }
}
