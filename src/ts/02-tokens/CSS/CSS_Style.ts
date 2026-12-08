/**
 * @since 0.1.0-alpha
 * 
 * @packageDocumentation
 */
/*!
 * @maddimathon/design-system-utilities@___CURRENT_VERSION___
 * @license MIT
 */

import type { RecursivePartial } from '@maddimathon/utility-typescript/types';

import {
    deleteUndefinedProps, mergeArgs, mergeArgsAsync,
} from '@maddimathon/utility-typescript';

import type {
    AnyTokenLevel,
    RequiredHeadingLevels,
    TokenTypes,
    WholeTokenLevel,
} from '../@types.js';

import { objectGenerator, objectGeneratorAsync } from '../../01-utilities/objectGenerator.js';
import { objectKeySort_Tokens } from '../../01-utilities/objectKeySort_Tokens.js';
import { AbstractTokens } from '../abstract/AbstractTokens.js';

/**
 * Generates a complete token object for the design system.
 * 
 * @since 0.1.0-alpha
 */
export class Tokens_CSS_Style<T_Params extends TokenTypes.Style.TypeParams> extends AbstractTokens<{
    data: Tokens_CSS_Style.Data<T_Params>;
    json: Tokens_CSS_Style.JsonReturn<T_Params>;
    scss: Tokens_CSS_Style.ScssVars<T_Params>;
}> {

    /**
     * Builds style tokens faster.
     * 
     * @since 0.1.0-beta
     */
    public static async build<T_Params extends TokenTypes.Style.TypeParams>( partial: Tokens_CSS_Style.InputParam<T_Params> = {} ): Promise<Tokens_CSS_Style<T_Params>> {

        return Tokens_CSS_Style.buildData( partial ).then(
            ( data ) => new Tokens_CSS_Style( data )
        );
    }

    /**
     * Builds style tokens data faster.
     * 
     * @since 0.1.0-beta
     */
    public static async buildData<T_Params extends TokenTypes.Style.TypeParams>( partial: Tokens_CSS_Style.InputParam<T_Params> = {} ): Promise<Tokens_CSS_Style.Data<T_Params>> {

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
        } satisfies Pick<Tokens_CSS_Style.Data<T_Params>, 'blockquote' | 'form' | 'hr' | 'label' | 'logo' | 'selection' | 'table'>;

        return Promise.all( [
            Tokens_CSS_Style.iconStyle<T_Params>( partial.icon ).then(
                async ( icon ) => [
                    await Tokens_CSS_Style.alertStyle<T_Params>( icon, partial.alert ),
                    icon,
                ] as const
            ),

            objectGeneratorAsync(
                [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ] as const,
                async ( hdg ) => Tokens_CSS_Style.headingStyle<T_Params, typeof hdg>( hdg, partial.heading?.[ hdg ] )
            ).then( async ( hdgs ) => ( {
                ...hdgs,
                unstyled: await Tokens_CSS_Style.headingStyle<T_Params, 'unstyled'>( 'unstyled', partial.heading?.unstyled ),
            } ) ),

            Tokens_CSS_Style.widgetStyle<T_Params>( partial.widget ),
        ] ).then(
            async ( [ [ alert, icon ], heading, widget ] ) => {

                const [
                    button,
                    flowMargin,
                    input,
                    link,
                    linkCard,
                    subheading,
                    toggle,
                    backdrop,
                ] = await Promise.all( [
                    Tokens_CSS_Style.buttonStyle<T_Params>( icon, partial.button ),

                    Tokens_CSS_Style.flowMargins(
                        {
                            $: '400',
                            large: '600',
                            small: '300',
                            button: {
                                $: '300',
                                touch: '400',
                            },
                        },
                        partial?.[ 'flow-margin' ],
                    ),

                    Tokens_CSS_Style.inputStyle<T_Params>( partial.input ),

                    mergeArgsAsync( {
                        focus: {
                            offset: '200' satisfies AnyTokenLevel as AnyTokenLevel,
                        },
                        icon: {
                            buffer: icon.inline.buffer,
                            font: icon.font,
                            pseudo: icon.pseudo,
                            'vertical-align': icon[ 'vertical-align' ],
                        },
                        underline: {
                            offset: '600' satisfies AnyTokenLevel as AnyTokenLevel,
                            thickness: '100' satisfies AnyTokenLevel as AnyTokenLevel,
                        },
                    } satisfies Tokens_CSS_Style.Data<T_Params>[ 'link' ], partial.link, true ),

                    Tokens_CSS_Style.linkCardStyle<T_Params>( alert, partial[ 'link-card' ] ),

                    objectGeneratorAsync(
                        [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'unstyled' ] as const,
                        async ( hdg ) => Tokens_CSS_Style.subheadingStyle<T_Params, typeof hdg>( hdg, heading, partial.subheading?.[ hdg ] )
                    ),

                    Tokens_CSS_Style.toggleStyle<T_Params>( heading, icon, widget, partial.toggle ),
                    Tokens_CSS_Style.backdropStyle<T_Params>( partial.backdrop ),
                ] );

                return {
                    alert,
                    backdrop,
                    blockquote: mergeArgs( defaults.blockquote, partial.blockquote, true ),
                    button,
                    'flow-margin': flowMargin,
                    form: mergeArgs( defaults.form, partial.form, true ),
                    heading,
                    hr: mergeArgs( defaults.hr, partial.hr, true ),
                    icon,
                    input,
                    label: mergeArgs( defaults.label, partial.label, true ),
                    link,
                    'link-card': linkCard,
                    logo: mergeArgs( defaults.logo, partial.logo, true ),
                    selection: mergeArgs( defaults.selection, partial.selection, true ),
                    subheading,
                    table: mergeArgs( defaults.table, partial.table, true ),
                    toggle,
                    widget,
                } satisfies Tokens_CSS_Style.Data<T_Params>;
            }
        );
    }

    /**
     * @since 0.1.0-beta
     */
    public static async alertStyle<T_Params extends TokenTypes.Style.TypeParams>(
        iconStyles: Tokens_CSS_Style.IconStyles<never>,
        partial: Tokens_CSS_Style.InputParam<T_Params>[ 'alert' ] = {},
    ): Promise<Tokens_CSS_Style.AlertStyles> {

        const headingMaker = ( num: number | 'unstyled' ): Tokens_CSS_Style.AlertStyles_Heading => {

            const style = {
                'background-color': 'background-primary',

                margin: {
                    block: {
                        start: 0.09375,
                        end: 0,
                    },
                },
            } satisfies Tokens_CSS_Style.AlertStyles_Heading;

            // returns
            if ( num === 'unstyled' ) {
                return {
                    'background-color': partial.heading?.[ num ]?.[ 'background-color' ] ?? style[ 'background-color' ],

                    margin: {
                        block: {
                            start: partial.heading?.[ num ]?.margin?.block.start ?? style.margin.block.start,
                            end: partial.heading?.[ num ]?.margin?.block.end ?? style.margin.block.end,
                        },
                    },
                } satisfies Tokens_CSS_Style.AlertStyles_Heading;
            }

            if ( num >= 1 ) {
                style.margin.block.start = 0.125;
            }

            // if ( num >= 2 ) {
            // }

            if ( num >= 3 ) {
                style.margin.block.start = 0.0625;
            }

            if ( num >= 4 ) {
                style.margin.block.start = 0.0625;
            }

            if ( num >= 5 ) {
                style.margin.block.start = 0.09375;
            }

            if ( num >= 6 ) {
                style.margin.block.start = 0.125;
            }

            if ( num >= 7 ) {
                style.margin.block.start = 0.0625;
                style[ 'background-color' ] = 'background-secondary';
            }

            // if ( num >= 8 ) {
            // }

            if ( num >= 9 ) {
                style.margin.block.start = 0.09375;
                style[ 'background-color' ] = 'background-grey';
            }

            // if ( num >= 10 ) {
            // }

            return {
                'background-color': partial.heading?.[ num ]?.[ 'background-color' ] ?? style[ 'background-color' ],

                margin: {
                    block: {
                        start: partial.heading?.[ num ]?.margin?.block.start ?? style.margin.block.start,
                        end: partial.heading?.[ num ]?.margin?.block.end ?? style.margin.block.end,
                    },
                },
            } satisfies Tokens_CSS_Style.AlertStyles_Heading;
        };

        const heading: Tokens_CSS_Style.AlertStyles[ 'heading' ] = mergeArgs(
            objectGenerator(
                [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 'unstyled' ] as const,
                headingMaker,
            ) satisfies Tokens_CSS_Style.AlertStyles[ 'heading' ],
            deleteUndefinedProps( partial.heading ?? {} ),
            true,
        );

        return mergeArgs(
            {
                background: 'background-primary',

                border: {
                    color: 'ui-primary',
                    radius: 0,
                    style: 'solid',
                    width: '200',
                },

                color: 'text-primary',

                'flow-margin': {} as Tokens_CSS_Style.AlertStyles[ 'flow-margin' ],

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
            } satisfies Tokens_CSS_Style.AlertStyles,
            {
                ...partial,
                'flow-margin': await this.flowMargins(
                    {
                        $: '300',
                        large: '400',
                        small: '200',
                        button: {
                            $: '200',
                            touch: '300',
                        },
                        self: 'margins-flow-firm',
                    },
                    partial[ 'flow-margin' ],
                ),
                heading,
            },
            true,
        );
    }

    /**
     * @since 0.1.0-beta
     */
    public static async backdropStyle<T_Params extends TokenTypes.Style.TypeParams>(
        partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'backdrop' ],
    ): Promise<Tokens_CSS_Style.BackdropStyles.Parsed> {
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
                before: '62.5%' as TokenTypes.Css.Number.Percent,
                after: '18.75%' as TokenTypes.Css.Number.Percent,
            },
        } satisfies Tokens_CSS_Style.BackdropStyles.Parsed;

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

        return mergeArgsAsync(
            defaults,
            {
                ...partial,

                background: deleteUndefinedProps( {
                    before: background_before,
                    after: background_after,
                } ),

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
            } satisfies Partial<Tokens_CSS_Style.BackdropStyles.Parsed>,
            false,
        );
    }

    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta — Added partial param.
     */
    public static async buttonStyle<T_Params extends TokenTypes.Style.TypeParams>(
        iconStyles: Tokens_CSS_Style.IconStyles<never>,
        partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'button' ],
    ): Promise<{
        $: Tokens_CSS_Style.ButtonStyles;
        disabled: Tokens_CSS_Style.ButtonStyles_Disabled;
        inline: Tokens_CSS_Style.ButtonStyles_Inline;
    }> {

        const style = mergeArgs(
            {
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

            } satisfies Tokens_CSS_Style.ButtonStyles,
            partial?.$,
            true,
        );

        return {
            $: style,

            disabled: mergeArgs(
                {
                    border: {
                        radius: style.border.radius,
                        style: 'dashed',
                    },

                    font: {
                        weight: style.font.weight,
                        style: 'italic',
                    },

                    'letter-spacing': style[ 'letter-spacing' ],
                    'text-transform': style[ 'text-transform' ],
                } satisfies Tokens_CSS_Style.ButtonStyles_Disabled,
                partial?.disabled ?? {},
                true,
            ),

            inline: mergeArgs(
                {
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

                        'vertical-align': style.icon[ 'vertical-align' ],
                    },

                    'letter-spacing': style[ 'letter-spacing' ],
                    'line-height': style[ 'line-height' ],

                    padding: {
                        block: style.padding.block,
                        inline: style.padding.inline,
                    },

                    'text-transform': style[ 'text-transform' ],

                    width: style.width,

                    'vertical-align': 'baseline',

                } satisfies Tokens_CSS_Style.ButtonStyles_Inline,
                partial?.inline ?? {},
                true,
            ),

        } as const satisfies Tokens_CSS_Style.Data<T_Params>[ 'button' ];
    }

    /**
     * @since 0.3.0
     */
    public static async flowMargins<
        T_Defaults extends Partial<Tokens_CSS_Style.FlowMargin>,
        T_Partial extends RecursivePartial<Tokens_CSS_Style.FlowMargin>,
    >(
        defaults: T_Defaults,
        partial?: T_Partial,
    ): Promise<Omit<T_Defaults, 'button'> & { button: Extract<T_Defaults[ 'button' ], object>; }> {

        const default_button: {
            $: undefined | AnyTokenLevel;
            touch?: undefined | AnyTokenLevel;
        } = typeof defaults.button === 'object'
                ? defaults.button
                : {
                    $: defaults.button,
                };

        const partial_button: {
            $?: undefined | AnyTokenLevel;
            touch?: undefined | AnyTokenLevel;
        } = typeof partial?.button === 'object'
                ? partial?.button
                : {
                    $: partial?.button,
                };

        return mergeArgs(
            defaults as Omit<T_Defaults, 'button'>,
            {
                ...partial,

                button: {
                    $: partial_button.$ ?? default_button.$ ?? '200',
                    touch: partial_button.touch ?? default_button.touch ?? partial?.$ ?? defaults.$ ?? '400',
                },
            } as Omit<T_Partial, 'button'> & { button: Extract<T_Partial[ 'button' ], object>; },
            true,
        ) as Omit<T_Defaults, 'button'> & { button: Extract<T_Defaults[ 'button' ], object>; };
    }

    /**
     * @since 0.1.0-alpha
     * @since 0.1.0-beta — Added partial param.
     */
    public static async headingStyle<
        T_Params extends TokenTypes.Style.TypeParams,
        T_Key extends keyof Tokens_CSS_Style.Data<T_Params>[ 'heading' ],
    >(
        heading: T_Key,
        partial?: RecursivePartial<Tokens_CSS_Style.HeadingStyles_Generic<T_Key>>,
    ): Promise<Tokens_CSS_Style.HeadingStyles_Generic<T_Key>> {

        const headingAsNum = ( typeof heading === 'number' && heading >= 1 ) ? heading : 11;

        const style: Tokens_CSS_Style.HeadingStyles = {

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
        if ( heading === 'unstyled' ) {
            return mergeArgs(
                {
                    color: 'text-primary',

                    font: {
                        ...style.font,
                        family: 'body',
                        size: 'bigger-1',
                    },

                    'flow-margin': {
                        self: 'margins-flow-large',
                    },

                    'letter-spacing': style[ 'letter-spacing' ],
                    'line-height': '300',
                    'text-transform': style[ 'text-transform' ],

                    padding: style.padding,
                } satisfies Tokens_CSS_Style.HeadingStyles_Unstyled,
                partial,
                true,
            ) satisfies Tokens_CSS_Style.HeadingStyles_Unstyled as Tokens_CSS_Style.HeadingStyles_Generic<T_Key>;
        }

        if ( headingAsNum >= 1 ) {
            style.font.weight = '900';
            style[ 'line-height' ] = 1.1;
            style.margin.block.start = '800';
        }

        if ( headingAsNum >= 2 ) {
            style.font.weight = '800';
            style[ 'line-height' ] = '100';
        }

        if ( headingAsNum >= 3 ) {
            style.font.weight = '700';
            style[ 'line-height' ] = '200';
        }

        if ( headingAsNum >= 4 ) {
            style.font.style = 'italic';
            style.margin.block.start = '600';
        }

        if ( headingAsNum >= 5 ) {
            style.font.weight = '600';
            style.font.style = 'italic';
        }

        if ( headingAsNum >= 6 ) {
            style.font.weight = '500';
        }

        if ( headingAsNum >= 7 ) {
            style.font.weight = '500';
            style.font.style = 'normal';

            style[ 'line-height' ] = '400';
        }

        if ( headingAsNum >= 8 ) {
            style.font.style = 'italic';
        }

        if ( headingAsNum >= 9 ) {
            style.margin.block.start = '500';
        }

        return mergeArgs( style, partial, true ) satisfies Tokens_CSS_Style.HeadingStyles as Tokens_CSS_Style.HeadingStyles_Generic<T_Key>;
    }

    /**
     * @since 0.1.0-beta
     */
    public static async subheadingStyle<
        T_Params extends TokenTypes.Style.TypeParams,
        T_Key extends keyof Tokens_CSS_Style.Data<T_Params>[ 'subheading' ],
    >(
        subheading: T_Key,
        headingStyles: Tokens_CSS_Style.Data<T_Params>[ 'heading' ],
        partial?: RecursivePartial<Tokens_CSS_Style.SubheadingStyles>,
    ): Promise<RecursivePartial<Tokens_CSS_Style.SubheadingStyles>> {

        const subheadingAsNum = ( typeof subheading === 'number' && subheading >= 1 ) ? subheading : 11;

        const style: RecursivePartial<Tokens_CSS_Style.SubheadingStyles> = {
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

        if ( subheadingAsNum === 1 ) {

            style.font = {
                ...style.font,
                size: 'heading-6',
                weight: headingStyles.unstyled.font.weight,
            };

            style[ 'line-height' ] = headingStyles[ 6 ][ 'line-height' ];

            style.margin = {
                block: {
                    start: '200',
                },
            };

            style.padding = {
                block: {
                    start: 0,
                    end: headingStyles[ 6 ].padding.block.end,
                },
            };
        }

        return mergeArgs( style, partial, true ) satisfies RecursivePartial<Tokens_CSS_Style.SubheadingStyles>;
    }

    /**
     * @since 0.1.0-beta
     */
    public static async iconStyle<T_Params extends TokenTypes.Style.TypeParams>(
        partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'icon' ],
    ): Promise<Tokens_CSS_Style.IconStyles<T_Params>> {

        return mergeArgs(
            {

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

            } satisfies Tokens_CSS_Style.IconStyles<T_Params & { iconSizes: never; }>,
            partial,
            true,
        ) as Tokens_CSS_Style.IconStyles<T_Params>;
    }

    /**
     * @since 0.1.0-beta
     */
    public static async inputStyle<T_Params extends TokenTypes.Style.TypeParams>( partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'input' ] ): Promise<Tokens_CSS_Style.Data<T_Params>[ 'input' ]> {

        const style = mergeArgs( {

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
        } satisfies Tokens_CSS_Style.InputStyles, partial?.$ ?? {}, true );

        const disabled: Tokens_CSS_Style.InputStyles_Variation = {
            ...partial?.disabled,

            border: {
                radius: style.border.radius,
                style: 'dashed',

                ...partial?.disabled?.border,
            },
        };

        const readonly: Tokens_CSS_Style.InputStyles_Variation = {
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
    public static async linkCardStyle<T_Params extends TokenTypes.Style.TypeParams>(
        alertStyles: Tokens_CSS_Style.AlertStyles,
        partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'link-card' ],
    ): Promise<Tokens_CSS_Style.Data<T_Params>[ 'link-card' ]> {

        const inputColours = {
            background: partial?.background ?? {},
            border: partial?.border?.color ?? {},
            heading: partial?.heading?.color ?? {},
            subheading: partial?.subheading?.color ?? {},
        } as const;

        const allColours_default = (
            inputColours.background.$
            && inputColours.border.$
            && inputColours.heading.$
            && inputColours.subheading.$
        )
            ? {
                background: inputColours.background.$,
                border: inputColours.border.$,
                heading: inputColours.heading.$,
                subheading: inputColours.subheading.$,
            } as const
            : {
                background: 'background-bright',
                border: 'ui-grey',
                heading: 'link',
                subheading: 'text-grey',
            } as const;

        const allColours_hover = (
            inputColours.background.hover
            && inputColours.border.hover
            && inputColours.heading.hover
            && inputColours.subheading.hover
        )
            ? {
                background: inputColours.background.hover,
                border: inputColours.border.hover,
                heading: inputColours.heading.hover,
                subheading: inputColours.subheading.hover,
            } as const
            : {
                background: 'background-alt',
                border: 'link-ui-hover',
                heading: 'link-hover',
                subheading: 'link-hover',
            } as const;

        const allColours_active = (
            inputColours.background.active
            && inputColours.border.active
            && inputColours.heading.active
            && inputColours.subheading.active
        )
            ? {
                background: inputColours.background.active,
                border: inputColours.border.active,
                heading: inputColours.heading.active,
                subheading: inputColours.subheading.active,
            } as const
            : {
                background: 'background-alt',
                border: 'link-ui-active',
                heading: 'link-active',
                subheading: 'link-active',
            } as const;

        const flowMargin = await Tokens_CSS_Style.flowMargins(
            {
                $: alertStyles[ 'flow-margin' ].$,
                button: alertStyles[ 'flow-margin' ].button,
                large: alertStyles[ 'flow-margin' ].large,
                small: alertStyles[ 'flow-margin' ].small,

                self: 'margins-flow-large',
            } satisfies Tokens_CSS_Style.Data<T_Params>[ 'link-card' ][ 'flow-margin' ],
            partial?.[ 'flow-margin' ] ?? {},
        );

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

            'line-height': partial?.[ 'line-height' ] ?? alertStyles[ 'line-height' ],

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
        } satisfies Tokens_CSS_Style.Data<T_Params>[ 'link-card' ];
    }

    /**
     * @since 0.1.0-beta
     */
    public static async toggleStyle<T_Params extends TokenTypes.Style.TypeParams>(
        headingStyles: Tokens_CSS_Style.Data<T_Params>[ 'heading' ],
        iconStyles: Tokens_CSS_Style.IconStyles<never>,
        widgetStyles: Tokens_CSS_Style.WidgetStyles,
        partial: Tokens_CSS_Style.InputParam<T_Params>[ 'toggle' ] = {},
    ): Promise<Tokens_CSS_Style.ToggleStyles> {

        const flowMargin = await this.flowMargins(
            {
                $: widgetStyles[ 'flow-margin' ].$,
                small: widgetStyles[ 'flow-margin' ].small,
                large: widgetStyles[ 'flow-margin' ].large,
                button: widgetStyles[ 'flow-margin' ].button,
            } satisfies Tokens_CSS_Style.WidgetStyles[ 'flow-margin' ],
            partial?.[ 'flow-margin' ],
        );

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

            'line-height': partial.content?.[ 'line-height' ] ?? widgetStyles[ 'line-height' ],

            padding: {
                block: partial.content?.padding?.block ?? widgetStyles.padding.block,
                inline: partial.content?.padding?.inline ?? widgetStyles.padding.inline,
            },

        } as const satisfies Tokens_CSS_Style.ToggleStyles[ 'content' ];

        const _control_marginBlockEnd = partial.control?.$?.margin?.block?.end ?? '100' as const;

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
            } satisfies Tokens_CSS_Style.ToggleStyles_ControlHeading,

            heading: mergeArgs(
                objectGenerator(
                    [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ] as const,
                    ( num ) => ( {
                        ...partial.control?.heading?.[ num ],

                        margin: {
                            block: {
                                end: partial.control?.$?.margin?.block?.end ?? _control_marginBlockEnd,
                            },

                            ...partial.control?.heading?.[ num ]?.margin,
                        },
                    } satisfies RecursivePartial<Tokens_CSS_Style.ToggleStyles_ControlHeading> ),
                ) satisfies Tokens_CSS_Style.ToggleStyles[ 'control' ][ 'heading' ],
                deleteUndefinedProps( partial.control?.heading ?? {} ),
                true,
            ),
        } as const satisfies Tokens_CSS_Style.ToggleStyles[ 'control' ];

        return {
            content,
            control,

            'flow-margin': {
                ...flowMargin,
                self: partial?.[ 'flow-margin' ]?.self ?? 'margins-flow-firm',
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
    public static async widgetStyle<T_Params extends TokenTypes.Style.TypeParams>(
        partial?: Tokens_CSS_Style.InputParam<T_Params>[ 'widget' ],
    ): Promise<Tokens_CSS_Style.WidgetStyles> {

        return {
            background: partial?.background ?? 'background-grey',

            border: mergeArgs( {
                color: 'ui-grey',
                radius: 0,
                style: 'solid',
                width: '200',
            }, partial?.border ?? {}, true ),

            'line-height': partial?.[ 'line-height' ] ?? '300',

            'flow-margin': await this.flowMargins(
                {
                    $: '300',
                    large: '500',
                    small: '200',
                } satisfies Partial<Tokens_CSS_Style.WidgetStyles[ 'flow-margin' ]>,
                partial?.[ 'flow-margin' ],
            ),

            padding: mergeArgs( {
                block: '400',
                inline: '400',
            }, partial?.padding ?? {}, true ),
        };
    }

    public static get default(): Promise<Tokens_CSS_Style.Data<{ iconSizes: never; }>> {
        return Tokens_CSS_Style.buildData();
    }

    protected constructor (
        public readonly data: Tokens_CSS_Style.Data<T_Params>,
    ) {
        super();
    }

    public toJSON(): Tokens_CSS_Style.JsonReturn<T_Params> {
        return this.data;
    }

    public toScssVars(): Tokens_CSS_Style.ScssVars<T_Params> {
        return objectKeySort_Tokens( {
            ...this.data,
            presetOpacities: [
                this.data.selection.background.opacity.low,
                this.data.selection.background.opacity.average,
                this.data.selection.background.opacity.high,
            ],
        }, true );
    }
}

/**
 * Utilities for the {@link Tokens_CSS_Style} class.
 * 
 * @since 0.1.0-alpha
 */
export namespace Tokens_CSS_Style {

    /**
     * @since 0.1.0-beta
     */
    export type AlertStyles = {

        /**
         * This should be a theme slug.
         */
        background: string;

        border: {
            /**
             * This should be a theme slug.
             */
            color: string;

            radius: TokenTypes.Css.BorderRadius;
            style: string;
            width: TokenTypes.Css.BorderWidth;
        };

        /**
         * For the headline. This should be a theme slug.
         */
        color: string;

        gap: {
            block: 0 | AnyTokenLevel;
            inline: 0 | AnyTokenLevel;
        };

        heading: {
            [ H in RequiredHeadingLevels | 'unstyled' ]: AlertStyles_Heading;
        } & {
            [ key: number ]: AlertStyles_Heading;
        };

        headline: {
            font: {
                /**
                 * Should be a font-size token slug.
                 */
                size: string;
                style: "normal" | "italic";
                weight: WholeTokenLevel;
            };

            'line-height': TokenTypes.Css.LineHeight;

            /**
             * Value for the first item after an icon (to be in em). Gets
             * overruled if that item is a heading.
             */
            margin: {
                block: {
                    start: number;
                    end: number;
                };
            };
        };

        icon: {
            /**
             * This should be a theme slug.
             */
            color: string;

            size: Omit<IconStyles<never>[ 'size' ], 'font' | 'pseudo'>;
        };

        'line-height': TokenTypes.Css.LineHeight;

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': FlowMargin.WithSelfFirm;

        padding: {
            block: AnyTokenLevel;
            inline: AnyTokenLevel;
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type AlertStyles_Heading = {
        /**
         * This should be a theme slug.
         */
        'background-color': string;

        /**
         * Values for the inner heading after an icon (to be in em).
         */
        margin: {
            block: {
                start: number;
                end: number;
            };
        };
    };

    /**
     * Styles for modal-type backdrops (that block the screen and can be clicked to exit the modal).
     * 
     * @since 0.1.0-beta
     */
    export type BackdropStyles = {
        /**
         * These should be keywords or theme slugs.
         */
        background: string | {
            before: string | {
                $: string;
                hover?: string;
                active?: string;
            };
            after?: string | {
                $: string;
                hover?: string;
                active?: string;
            };
        };

        /**
         * This should be a valid CSS backdrop-filter value
         */
        filter: string;

        opacity: TokenTypes.Css.Number.Percent | {
            before: TokenTypes.Css.Number.Percent;
            after?: TokenTypes.Css.Number.Percent;
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export namespace BackdropStyles {
        /**
         * @since 0.1.0-beta
         */
        export type Parsed = Omit<BackdropStyles, 'background' | 'opacity'> & {
            /**
             * These should be keywords or theme slugs.
             */
            background: {
                before: {
                    $: string;
                    hover?: string;
                    active?: string;
                };
                after?: {
                    $: string;
                    hover?: string;
                    active?: string;
                };
            };

            opacity: {
                before: TokenTypes.Css.Number.Percent;
                after?: TokenTypes.Css.Number.Percent;
            };
        };
    }

    /**
     * @since 0.1.0-beta
     */
    export type ButtonStyles = {

        border: {
            radius: TokenTypes.Css.BorderRadius;
            style: string;
            width: TokenTypes.Css.BorderWidth;
        };

        display: "block" | "flex";

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': {
            self: FlowMargin.SelfFirm;
        };

        focus: {
            offset: AnyTokenLevel;
        };

        font: {
            /**
             * Should be a font-family token slug.
             */
            family?: undefined | string;

            /**
             * Should be a font-size token slug.
             */
            size: string;

            style: "normal" | "italic";
            weight: WholeTokenLevel;
        };

        icon: Omit<IconStyles_Spacing, 'size'> & {
            size: Omit<IconStyles_Spacing[ 'size' ], '$' | 'large'>;
        };

        'letter-spacing': TokenTypes.Css.LetterSpacing;
        'line-height': TokenTypes.Css.LineHeight;

        padding: {
            block: 0 | AnyTokenLevel;
            inline: 0 | AnyTokenLevel;
        };

        'text-transform': TokenTypes.Css.TextTransform;

        width: string;
    };

    /**
     * @since 0.1.0-beta
     */
    export type ButtonStyles_Disabled = Omit<
        ButtonStyles,
        'border' | 'display' | 'flow-margin' | 'focus' | 'font' | 'gap' | 'icon' | 'line-height' | 'margin' | 'padding' | 'width'
    > & {
        border: Omit<ButtonStyles[ 'border' ], 'width'>;
        font: Omit<ButtonStyles[ 'font' ], 'size'>;
    };

    /**
     * Inline buttons are buttons meant to be inline with text (rather than in
     * its own line(s)).
     * 
     * @since 0.1.0-beta
     */
    export type ButtonStyles_Inline = Omit<ButtonStyles, 'border' | 'display' | 'flow-margin' | 'margin'> & {
        border: Omit<ButtonStyles[ 'border' ], 'width'>;
        'vertical-align': TokenTypes.Css.VerticalAlign;
    };

    /**
     * The flow margins to be included in various other styles for the
     * set-flow-margins mixin.
     */
    export type FlowMargin = {
        $: AnyTokenLevel;
        large: AnyTokenLevel;
        small: AnyTokenLevel;

        /**
         * Gap for button spans.
         */
        button: AnyTokenLevel | {
            $: AnyTokenLevel;
            /**
             * Explicitly set a size for the button span gap for touch-screens.
             */
            touch?: AnyTokenLevel;
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export namespace FlowMargin {

        /**
         * @since 0.1.0-beta
         */
        export type Parsed = Omit<FlowMargin, 'button'> & {
            button: Extract<FlowMargin[ 'button' ], object>;
        };

        /**
         * @since 0.1.0-beta
         */
        export type Self = 'margins-flow' | 'margins-flow-small' | 'margins-flow-large';

        /**
         * @since 0.1.0-beta
         */
        export type SelfFirm = 'margins-flow-firm' | 'margins-flow-firm-small' | 'margins-flow-firm-large';

        /**
         * @since 0.1.0-beta
         */
        export type WithSelf = FlowMargin & {
            self: Self;
        };

        /**
         * @since 0.1.0-beta
         */
        export type WithSelfFirm = FlowMargin & {
            self: SelfFirm;
        };
    }

    /**
     * @since 0.1.0-beta
     */
    export type HeadingStyles = {

        font: {
            /**
             * This should be a font family slug.
             */
            family: string;
            style: "normal" | "italic";
            weight: WholeTokenLevel;
        };

        icon?: undefined | RecursivePartial<Omit<IconStyles_Spacing, 'size' | 'vertical-align'>> & {
            /**
             * This should be a theme slug.
             */
            color?: undefined | string;
            size?: undefined | Partial<Omit<IconStyles_Spacing[ 'size' ], '$' | 'large'>>;
        };

        'letter-spacing': TokenTypes.Css.LetterSpacing;
        'line-height': TokenTypes.Css.LineHeight;
        'text-transform': TokenTypes.Css.TextTransform;

        margin: {
            block: {
                start: 0 | AnyTokenLevel;
            };
        };

        padding: {
            block: {
                start: 0 | TokenTypes.Css.Number.Em | AnyTokenLevel;
                end: 0 | TokenTypes.Css.Number.Em | AnyTokenLevel;
            };
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type HeadingStyles_Generic<T_Key extends keyof Tokens_CSS_Style.Data<TokenTypes.Style.TypeParams>[ 'heading' ]> =
        "unstyled" extends T_Key
        ? HeadingStyles_Unstyled
        : HeadingStyles;

    /**
     * @since 0.1.0-beta
     */
    export type HeadingStyles_Unstyled = Omit<HeadingStyles, 'margin'> & {
        /**
         * This should be a theme slug.
         */
        color: string;

        font: HeadingStyles[ 'font' ] & {
            /**
             * This should be a font size slug.
             */
            size: string;
        };

        'flow-margin': {
            self: FlowMargin.Self;
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type IconStyles_Spacing = {
        buffer: {
            $: TokenTypes.Css.Number.Relative;
            start: number;
            end: number;
        };

        embedded: {
            bottom: TokenTypes.Css.Number.Em;
        };

        font: { top: TokenTypes.Css.Number.Em; };
        pseudo: { top: TokenTypes.Css.Number.Em; };

        size: IconStyles<never>[ 'size' ];

        'vertical-align': IconStyles<never>[ 'vertical-align' ];
    };

    /**
     * @since 0.1.0-beta
     */
    export type IconStyles<T_Params extends TokenTypes.Style.TypeParams> = {
        /**
         * This should be a theme slug.
         */
        color: string;

        font: IconStyles_Spacing[ 'font' ];

        inline: {
            buffer: IconStyles_Spacing[ 'buffer' ],

            'line-height': 'normal' | Exclude<TokenTypes.Css.LineHeight, AnyTokenLevel>;
        };

        pseudo: IconStyles_Spacing[ 'pseudo' ];

        size: {
            $: TokenTypes.Css.Number.Em;
            large: TokenTypes.Css.Number.Em;

            /**
             * For inline icons using the icon font.
             */
            font: TokenTypes.Css.Number.Em;

            /**
             * For inline icons in before/after pseudo classes.
             */
            pseudo: TokenTypes.Css.Number.Em;
        } & {
            [ K in T_Params[ 'iconSizes' ] ]: TokenTypes.Css.Number.Em;
        };

        'vertical-align': TokenTypes.Css.VerticalAlign;
    };

    /**
     * @since 0.1.0-beta
     */
    export type InputStyles = {

        border: {
            radius: TokenTypes.Css.BorderRadius;
            style: string;
            width: TokenTypes.Css.BorderWidth;
        };

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': {
            self: FlowMargin.SelfFirm;
        };

        focus: {
            offset: AnyTokenLevel;
        };

        /**
         * Used for input fields with the icon font family utility class.
         */
        icons: {
            'letter-spacing': TokenTypes.Css.LetterSpacing;

            offset: {
                block: {
                    start: TokenTypes.Css.Number.Em;
                    end: TokenTypes.Css.Number.Em;
                };
            };
        };

        label: {
            font: {
                style: "normal" | "italic";
                weight: WholeTokenLevel;
            };

            'line-height': TokenTypes.Css.LineHeight;
        };

        'line-height': TokenTypes.Css.LineHeight;

        // margin: {
        //     block: {
        //         start: AnyTokenLevel;
        //         end: AnyTokenLevel;

        //         /**
        //          * This is the gap between a label and its input.
        //          */
        //         gap: AnyTokenLevel;
        //     };
        // };

        padding: {
            block: AnyTokenLevel;
            inline: AnyTokenLevel;
        };

        /**
         * @since 0.1.0-beta
         */
        placeholder: {

            font: {
                style: "normal" | "italic";
            };

            opacity: {
                /**
                 * Contrast modes.
                 */
                [ C in Exclude<TokenTypes.Theme.Mode.ContrastOption, 'high' | 'max'> ]?: string;
            };
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type InputStyles_Variation = Omit<
        InputStyles,
        'border' | 'flow-margin' | 'focus' | 'icons' | 'label' | 'line-height' | 'margin' | 'padding' | 'placeholder'
    > & {
        border: Omit<InputStyles[ 'border' ], 'width'>;
    };

    /**
     * @since 0.3.0
     */
    export type LinkCardStyles = {
        /**
         * These should be theme slugs.
         */
        background: {
            $: string;
            hover: string;
            active: string;
        };

        border: {
            /**
             * These should be theme slugs.
             */
            color: {
                $: string;
                hover: string;
                active: string;
            };

            radius: TokenTypes.Css.BorderRadius;
            style: string;
            width: TokenTypes.Css.BorderWidth;
        };

        heading: {
            /**
             * These should be theme slugs.
             */
            color: {
                $: string;
                hover: string;
                active: string;
            };
        };

        'line-height': TokenTypes.Css.LineHeight;

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': FlowMargin.WithSelf;

        padding: {
            block: AnyTokenLevel;
            inline: AnyTokenLevel;
        };

        subheading: {
            /**
             * These should be theme slugs.
             */
            color: {
                $: string;
                hover: string;
                active: string;
            };
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type SubheadingStyles = Omit<HeadingStyles_Unstyled, 'font' | 'subheading'> & {
        /**
         * Should be a theme slug.
         */
        color: string;

        font: Omit<HeadingStyles_Unstyled[ 'font' ], 'family'>;

        margin: HeadingStyles[ 'margin' ];
    };

    /**
     * @since 0.1.0-beta
     */
    export type ToggleStyles = {

        /**
         * For the toggle content.
         */
        content: {
            /**
             * This should be a theme slug.
             */
            background: string;

            border: {
                radius: {
                    $: TokenTypes.Css.BorderRadius;
                    top?: TokenTypes.Css.BorderRadius;
                };

                style: {
                    $: TokenTypes.Css.BorderStyle;
                    top?: TokenTypes.Css.BorderStyle;
                    bottom?: TokenTypes.Css.BorderStyle;
                    left?: TokenTypes.Css.BorderStyle;
                    right?: TokenTypes.Css.BorderStyle;
                };

                width: TokenTypes.Css.BorderWidth;
            };

            'line-height': TokenTypes.Css.LineHeight;

            padding: {
                block: AnyTokenLevel;
                inline: AnyTokenLevel;
            };
        };

        /**
         * For the toggle control.
         */
        control: {
            $: ToggleStyles_ControlHeading;

            heading: {
                [ H in RequiredHeadingLevels ]?: RecursivePartial<ToggleStyles_ControlHeading>;
            } & {
                [ key: number ]: RecursivePartial<ToggleStyles_ControlHeading>;
            };
        };

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': FlowMargin.WithSelfFirm;

        icon: Pick<IconStyles<never>, 'vertical-align'> & {
            buffer: {
                start: TokenTypes.Css.Number.Relative;
                end: TokenTypes.Css.Number.Relative;
            };

            size: IconStyles<never>[ 'size' ][ '$' ];
        };

        /**
         * For the ToggleNavMenu astro component and
         * snippet-support-astro-toggle-nav-menu mixin.
         */
        nav: {

            /**
             * For the toggle content.
             */
            content: {
                /**
                 * This should be a theme slug.
                 */
                background: string;

                border: {
                    width: TokenTypes.Css.BorderWidth;
                };
            };

            title: {
                /**
                 * This should be a theme slug.
                 */
                background: string;
            };
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type ToggleStyles_ControlHeading = {
        margin: {
            block: HeadingStyles[ 'padding' ][ 'block' ];
        };

        padding: {
            block: HeadingStyles[ 'padding' ][ 'block' ];
        };
    };

    /**
     * @since 0.1.0-beta
     */
    export type WidgetStyles = {
        /**
         * This should be a theme slug.
         */
        background: string;

        border: {
            /**
             * This should be a theme slug.
             */
            color: string;

            radius: TokenTypes.Css.BorderRadius;
            style: string;
            width: TokenTypes.Css.BorderWidth;
        };

        'line-height': TokenTypes.Css.LineHeight;

        /**
         * Values for the set-flow-margins mixin.
         */
        'flow-margin': FlowMargin;

        padding: {
            block: AnyTokenLevel;
            inline: AnyTokenLevel;
        };
    };

    /**
     * @since 0.1.0-alpha
     */
    export type Data<T_Params extends TokenTypes.Style.TypeParams> = {

        /**
         * @since 0.1.0-beta
         */
        alert: AlertStyles;

        /**
         * @since 0.1.0-beta
         */
        backdrop: BackdropStyles.Parsed;

        /**
         * @since 0.1.0-beta
         */
        blockquote: {
            'flow-margin': {
                self: FlowMargin.SelfFirm,
            },
        };

        button: {
            $: ButtonStyles;
            disabled: ButtonStyles_Disabled;
            inline: ButtonStyles_Inline;
        };

        /**
         * Default values for the set-flow-margins mixin.
         * 
         * @since 0.1.0-beta
         */
        'flow-margin': FlowMargin.Parsed;

        /**
         * @since 0.1.0-beta
         */
        form: {
            $: {
                'flow-margin': {
                    self: FlowMargin.Self,
                },
            },
            search: {
                'flow-margin': {
                    self: FlowMargin.SelfFirm,
                },
            },
        };

        heading: {
            unstyled: HeadingStyles_Unstyled;
        } & {
            [ L in RequiredHeadingLevels ]: HeadingStyles;
        } & {
            [ key: number ]: HeadingStyles;
        };

        /**
         * @since 0.1.0-beta
         */
        hr: {
            border: {
                width: TokenTypes.Css.BorderWidth;
            },

            /**
             * This should be a theme slug.
             */
            color: string;

            'flow-margin': {
                self: FlowMargin.SelfFirm,
            },
        };

        /**
         * @since 0.1.0-beta
         */
        icon: IconStyles<T_Params>;

        /**
         * @since 0.1.0-beta
         */
        input: {
            $: InputStyles;
            file: Pick<InputStyles, 'padding'>;
            disabled: InputStyles_Variation;
            readonly: InputStyles_Variation;
        };

        /**
         * @since 0.1.0-beta
         */
        label: {
            'flow-margin': {
                self: FlowMargin.Self,
            },
        };

        /**
         * @since 0.4.6
         */
        link: {
            focus: {
                offset: AnyTokenLevel;
            };

            icon: Omit<IconStyles_Spacing, 'embedded' | 'size'>;

            underline: {
                offset: AnyTokenLevel;
                thickness: AnyTokenLevel;
            };
        };

        /**
         * @since 0.3.0
         */
        'link-card': LinkCardStyles;

        /**
         * @since 0.1.0-beta
         */
        logo: {
            /**
             * This should be a theme slug.
             */
            color: string;

            'flow-margin': {
                self: FlowMargin.Self | FlowMargin.SelfFirm,
            },
        };

        /**
         * @since 0.1.0-beta — Restructured object nesting.
         */
        selection: {
            background: {
                opacity: {
                    /**
                     * Contrast modes.
                     */
                    [ C in Exclude<TokenTypes.Theme.Mode.ContrastOption, 'max'> ]: TokenTypes.Css.Number.Percent;
                };
            };
        };

        /**
         * @since 0.1.0-beta
         */
        subheading: {
            [ L in RequiredHeadingLevels | 'unstyled' ]?: undefined | RecursivePartial<SubheadingStyles>;
        } & {
            [ key: number ]: RecursivePartial<SubheadingStyles>;
        };

        /**
         * @since 0.1.0-beta
         */
        table: {
            'flow-margin': {
                self: FlowMargin.SelfFirm,
            },
        };

        /**
         * Toggle block styles.
         * 
         * @since 0.1.0-beta
         */
        toggle: ToggleStyles;

        /**
         * @since 0.1.0-beta
         */
        widget: WidgetStyles;
    };

    /**
     * @since 0.1.0-alpha
     */
    export type InputParam<T_Params extends TokenTypes.Style.TypeParams> = {

        /**
         * @since 0.1.0-beta
         */
        alert?: Omit<RecursivePartial<AlertStyles>, 'heading'> & {
            heading?: undefined | {
                [ H in RequiredHeadingLevels | 'unstyled' ]?: undefined | Partial<AlertStyles_Heading>;
            } & {
                [ key: number ]: undefined | Partial<AlertStyles_Heading>;
            };
        };

        /**
         * @since 0.1.0-beta
         */
        backdrop?: RecursivePartial<BackdropStyles>;

        /**
         * @since 0.1.0-beta
         */
        blockquote?: RecursivePartial<Data<T_Params>[ 'blockquote' ]>;

        button?: {
            $?: RecursivePartial<ButtonStyles>;
            disabled?: RecursivePartial<ButtonStyles_Disabled>;
            inline?: RecursivePartial<ButtonStyles_Inline>;
        };

        /**
         * @since 0.1.0-beta
         */
        'flow-margin'?: RecursivePartial<Data<T_Params>[ 'flow-margin' ]>;

        /**
         * @since 0.1.0-beta
         */
        form?: RecursivePartial<Data<T_Params>[ 'form' ]>;

        heading?: {
            unstyled?: RecursivePartial<HeadingStyles_Unstyled>;
        } & {
            [ L in RequiredHeadingLevels ]?: RecursivePartial<HeadingStyles>;
        } & {
            [ key: number ]: RecursivePartial<HeadingStyles>;
        };

        /**
         * @since 0.1.0-beta
         */
        hr?: RecursivePartial<Data<T_Params>[ 'hr' ]>;

        /**
         * @since 0.1.0-beta
         */
        icon?: RecursivePartial<Omit<IconStyles<T_Params>, 'size'>> & {
            size: Partial<IconStyles<T_Params>[ 'size' ]> & {
                [ K in T_Params[ 'iconSizes' ] ]: TokenTypes.Css.Number.Em;
            };
        };

        input?: {
            $?: RecursivePartial<InputStyles>;
            file?: RecursivePartial<Pick<InputStyles, 'padding'>>;
            disabled?: RecursivePartial<InputStyles_Variation>;
            readonly?: RecursivePartial<InputStyles_Variation>;
        };

        /**
         * @since 0.1.0-beta
         */
        label?: RecursivePartial<Data<T_Params>[ 'label' ]>;

        /**
         * @since 0.4.6
         */
        link?: RecursivePartial<Data<T_Params>[ 'link' ]>;

        /**
         * @since 0.3.0
         */
        'link-card'?: RecursivePartial<LinkCardStyles>;

        /**
         * @since 0.1.0-beta
         */
        logo?: RecursivePartial<Data<T_Params>[ 'logo' ]>;

        /**
         * @since 0.1.0-beta — Restructured object nesting.
         */
        selection?: {
            background?: {
                opacity?: {
                    /**
                     * Contrast modes.
                     */
                    [ C in Exclude<TokenTypes.Theme.Mode.ContrastOption, 'max'> ]?: string;
                };
            };
        };

        /**
         * @since 0.1.0-beta
         */
        subheading?: {
            [ L in RequiredHeadingLevels | 'unstyled' ]?: undefined | RecursivePartial<SubheadingStyles>;
        } & {
            [ key: number ]: RecursivePartial<SubheadingStyles>;
        };

        /**
         * @since 0.1.0-beta
         */
        table?: RecursivePartial<Data<T_Params>[ 'table' ]>;

        /**
         * @since 0.1.0-beta
         */
        toggle?: RecursivePartial<ToggleStyles>;

        /**
         * @since 0.1.0-beta
         */
        widget?: RecursivePartial<WidgetStyles>;
    };

    /**
     * @since 0.1.0-alpha
     */
    export type JsonReturn<T_Params extends TokenTypes.Style.TypeParams> = Data<T_Params>;

    /**
     * @since 0.1.0-beta
     */
    export type ScssVars<T_Params extends TokenTypes.Style.TypeParams> = Data<T_Params> & {
        /**
         * Opacity levels to print as colour tokens.
         */
        presetOpacities: TokenTypes.Css.Number.Percent[];
    };
}