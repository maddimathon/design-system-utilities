/**
 * Utilities for constructing the schema.
 * 
 * @since 0.1.0-alpha
 * 
 * @packageDocumentation
 */
/*!
 * @maddimathon/design-system-utilities@___CURRENT_VERSION___
 * @license MIT
 */

import type { CssColours } from '@maddimathon/utility-sass';

import type { ColourUtilities } from '../01-utilities/ColourUtilities.js';

/**
 * @since 0.1.0-beta
 */
export namespace TokenTypes {

    /**
     * @since 0.1.0-beta
     */
    export namespace Colour {

        /**
         * Takes colour params and returns any allowed level, including 'black'
         * or 'white'.
         *
         * @since 0.1.0-beta
         */
        export type AnyLevel<T_ColourTypes extends Colour.TypeParams> = "black" | "white" | ColourUtilities.Levels.Required | T_ColourTypes[ 'extraLevels' ];

        /**
         * Enforces some shade names that are always present.
         * 
         * @since 0.1.0-alpha
         * @since 0.1.0-beta — Moved to {@link Colour} namespace.
         */
        export type GenericName<T_ColourName extends string> = "base" | T_ColourName;

        /**
         * Enforces some shade names that are always present.
         * 
         * @since 0.1.0-beta
         */
        export type GenericNameArray<T_ColourName extends string> = readonly [ "base", ...T_ColourName[] ];

        /**
         * Creates a Record-like object indexed instead colour shade levels.
         * 
         * @since 0.1.0-beta
         * @internal
         */
        export type LevelRecord<
            T_ColourTypes extends Colour.TypeParams,
            T_Value extends any,
        > = {
            [ L in ColourUtilities.Levels.Required ]: T_Value;
        } & {
                [ L in T_ColourTypes[ 'extraLevels' ] ]: T_Value;
            };

        /**
         * Creates a Record-like object indexed instead colour shade names.
         * 
         * @since 0.1.0-beta
         * @internal
         */
        export type NameRecord<
            T_ColourTypes extends Colour.TypeParams,
            T_Value extends any,
        > = {
            base: T_Value;
        } & {
                [ C in T_ColourTypes[ 'names' ] ]: T_Value;
            };

        /**
         * Creates a partial-ized Record-like object indexed instead colour shade levels.
         * 
         * @since 0.1.0-beta
         * @internal
         */
        export type PartialLevelRecord<
            T_ColourTypes extends Colour.TypeParams,
            T_Value extends any,
        > = {
            [ L in ColourUtilities.Levels.Required ]?: undefined | T_Value;
        } & {
                [ L in T_ColourTypes[ 'extraLevels' ] ]?: undefined | T_Value;
            };

        /**
         * Creates a partial-ized Record-like object indexed instead colour shade names.
         * 
         * @since 0.1.0-beta
         * @internal
         */
        export type PartialNameRecord<
            T_ColourTypes extends Colour.TypeParams,
            T_Value extends any,
        > = {
            base?: undefined | T_Value;
        } & {
                [ C in T_ColourTypes[ 'names' ] ]?: undefined | T_Value;
            };

        /**
         * Slugs representing the colour tokens in this system.
         * 
         * @since 0.1.0-alpha
         * @since 0.1.0-beta — Moved to {@link Colour} namespace. Changed param to {@link Colour.TypeParams}.
         */
        export type TokenSlug<
            T_ColourTypes extends Colour.TypeParams,
        > = `${ TokenTypes.Colour.GenericName<T_ColourTypes[ 'names' ]> }-${ ColourUtilities.Levels.Required | T_ColourTypes[ 'extraLevels' ] }`;

        /**
         * Type params for colour tokens.
         * 
         * @since 0.1.0-beta
         */
        export type TypeParams<
            T_ColourNames extends string = string,
            T_ExtraColourLevels extends ColourUtilities.Levels.Optional = ColourUtilities.Levels.Optional,
        > = {
            names: T_ColourNames;
            extraLevels: T_ExtraColourLevels;
        };
    }

    /**
     * @since 0.1.0-beta
     */
    export namespace Css {

        /**
         * Any valid string value for css.
         * 
         * @since 0.1.0-beta
         */
        export type AnyCssColour =
            | CssColours.Keyword
            | CssColours.Slug
            | SystemColor;

        /**
         * @since 0.1.0-beta
         */
        export type BorderRadius = 0 | AnyTokenLevel;

        /**
         * @since 0.1.0-beta
         */
        export type BorderStyle = 'none' | 'hidden' | 'dashed' | 'dotted' | 'double' | 'groove' | 'inset' | 'outset' | 'ridge' | 'solid' | GlobalKeywords;

        /**
         * @since 0.1.0-beta
         */
        export type BorderWidth = 0 | AnyTokenLevel;

        /**
         * Global keywords available for most properties.
         * 
         * @since 0.1.0-beta
         */
        export type GlobalKeywords = 'inherit' | 'initial' | 'revert' | 'revert-layer' | 'unset';

        /**
         * @since 0.1.0-beta
         */
        export type LetterSpacing = 'normal' | number | Number.Em | Number.Percent | 'inherit';

        /**
         * @since 0.1.0-beta
         */
        export type LineHeight = 'normal' | number | Number.Em | Number.Percent | AnyTokenLevel | GlobalKeywords;

        /**
         * @since 0.1.0-beta
         */
        export namespace Number {

            /**
             * A number with em units.
             * 
             * @since 0.1.0-beta
             */
            export type Em = 0 | `${ number }em` | `-${ number }em`;

            /**
             * A number with % units.
             * 
             * @since 0.1.0-beta
             */
            export type Percent = 0 | `${ number }%` | `-${ number }%`;

            /**
             * A number with em units.
             * 
             * @since 0.1.0
             */
            export type Rem = 0 | `${ number }rem` | `-${ number }rem`;

            /**
             * A number with em or rem units.
             * 
             * @since 0.1.0
             */
            export type Relative = Em | Rem;
        }

        /**
         * @since 0.1.0-alpha
         * @since 0.1.0-beta — Moved to {@link Css} namespace.
         */
        export type SystemColor =
            | CssColours.SystemColor
            | CssColours.SystemColor[];

        /**
         * @since 0.1.0-alpha
         */
        export type TextTransform = "none" | "capitalize" | "uppercase" | "lowercase" | "full-width" | "full-size-kana" | "math-auto";

        /**
         * @since 0.4.6
         */
        export type VerticalAlign =
            | "baseline"
            | "bottom"
            | "middle"
            | "sub"
            | "super"
            | "text-bottom"
            | "text-top"
            | "top"
            | Number.Em
            | Number.Percent | GlobalKeywords;
    }

    /**
     * @since 0.1.0-beta
     */
    export namespace Photos {

        /**
         * @since 0.1.0-beta
         */
        export type TypeParams<
            T_PhotoSlug extends string = string,
            T_ThumbnailSlug extends string = string,
        > = {
            photoSlugs: T_PhotoSlug;
            thumbnailSlugs: T_ThumbnailSlug;
        };
    }

    /**
     * @since 0.1.0-beta
     */
    export namespace Style {

        /**
         * @since 0.1.0-beta
         */
        export type TypeParams<
            T_IconExtraSize extends string = string,
        > = {
            iconSizes: T_IconExtraSize;
        };
    }

    /**
     * @since 0.1.0-beta
     */
    export namespace Theme {

        /**
         * Allowed options for the values of theme tokens (representing either CSS
         * System Colors or colour design tokens in this system).
         * 
         * @since 0.1.0-alpha
         * @since 0.1.0-beta — Moved to {@link Theme} namespace.
         */
        export type ColourOption<
            T_Types extends TokenTypes.Colour.TypeParams,
        > = Css.AnyCssColour | "black" | "white" | Colour.TokenSlug<T_Types>;

        /**
         * @since 0.1.0-beta
         */
        export type GetBrightnessKeys<
            T_ThemeTypes extends TokenTypes.Theme.TypeParams,
        > = "light" | "dark" | T_ThemeTypes[ 'brightness' ][ number ];

        /**
         * @since 0.1.0-beta
         */
        export type GetExtraBrightnessKeys<
            T_ThemeTypes extends TokenTypes.Theme.TypeParams,
        > = Exclude<T_ThemeTypes[ 'brightness' ][ number ], Mode.BrightnessRequired>;

        /**
         * @since 0.1.0-beta
         */
        export type GetContrastKeys<
            T_ThemeTypes extends TokenTypes.Theme.TypeParams,
        > = "low" | "average" | "high" | T_ThemeTypes[ 'contrast' ][ number ];

        /**
         * @since 0.1.0-beta
         */
        export type GetExtraContrastKeys<
            T_ThemeTypes extends TokenTypes.Theme.TypeParams,
        > = Exclude<T_ThemeTypes[ 'contrast' ][ number ], Mode.ContrastRequired>;

        /**
         * @since 0.1.0-beta
         */
        export namespace Mode {

            /**
             * An array of brightness mode slugs with the required slugs.
             * 
             * @since 0.1.0-beta
             */
            export type Brightness<
                T_ParamValue extends BrightnessOption[] | readonly BrightnessOption[] = BrightnessOption[],
            > = readonly [ "light", "dark", ...T_ParamValue ];

            /**
             * All allowed brightness mode slugs.
             * 
             * @since 0.1.0-beta
             */
            export type BrightnessOption = "light" | "dark";

            /**
             * All required brightness mode slugs.
             * 
             * @since 0.1.0-beta
             */
            export type BrightnessRequired = "light" | "dark";

            /**
             * An array of contrast mode slugs with the required slugs.
             * 
             * @since 0.1.0-alpha
             * @since 0.1.0-beta — Moved to {@link Theme.Mode} namespace.
             */
            export type Contrast<
                T_ParamValue extends ContrastOption[] | readonly ContrastOption[] = ContrastOption[],
            > = readonly [ "low", "average", "high", ...T_ParamValue ];

            /**
             * All allowed contrast mode slugs.
             * 
             * @since 0.1.0-alpha
             * @since 0.1.0-beta — Moved to {@link Theme.Mode} namespace.
             */
            export type ContrastOption = "low" | "average" | "high" | "max";

            /**
             * Creates a Record-like object indexed instead by contrast mode values.
             * 
             * @since 0.1.0-beta
             * @internal
             */
            export type ContrastRecord<
                T_ThemeTypes extends Theme.TypeParams,
                T_Value extends any,
            > = {
                [ C in ContrastRequired ]: T_Value;
            } & {
                    [ C in TokenTypes.Theme.GetContrastKeys<T_ThemeTypes> ]: T_Value;
                };

            /**
             * All required contrast mode slugs.
             * 
             * @since 0.1.0-beta
             */
            export type ContrastRequired = "low" | "average" | "high";

            /**
             * Creates an object of nested values indexed first by brightness mode, then by contrast mode.
             * 
             * @since 0.1.0-beta
             * @internal
             */
            export type NestedObject<
                T_ThemeTypes extends Theme.TypeParams,
                T_NestedValue extends any,
            > = {
                [ B in BrightnessRequired ]: ContrastRecord<T_ThemeTypes, T_NestedValue>;
            } & {
                    [ B in TokenTypes.Theme.GetBrightnessKeys<T_ThemeTypes> ]: ContrastRecord<T_ThemeTypes, T_NestedValue>;
                };

            /**
             * Creates a partial-ized Record-like object indexed instead by contrast mode values.
             * 
             * @since 0.1.0-beta
             * @internal
             */
            export type PartialContrastRecord<
                T_ThemeTypes extends Theme.TypeParams,
                T_Value extends any,
            > = {
                [ C in ContrastRequired ]?: undefined | T_Value;
            } & {
                    [ C in TokenTypes.Theme.GetContrastKeys<T_ThemeTypes> ]?: undefined | T_Value;
                };

            /**
             * Creates an object of nested values indexed first by brightness mode, then by contrast mode.
             * 
             * @since 0.1.0-beta
             * @internal
             */
            export type PartialNestedObject<
                T_ThemeTypes extends TokenTypes.Theme.TypeParams,
                T_NestedValue extends any,
            > = {
                [ B in TokenTypes.Theme.Mode.BrightnessRequired ]?: undefined | PartialContrastRecord<T_ThemeTypes, T_NestedValue>;
            } & {
                    [ B in TokenTypes.Theme.GetBrightnessKeys<T_ThemeTypes> ]?: undefined | PartialContrastRecord<T_ThemeTypes, T_NestedValue>;
                };
        }

        /**
         * Type params for theme tokens.
         * 
         * @since 0.1.0-beta
         */
        export type TypeParams<
            T_ThemeName extends string = string,
            T_ThemeBrightnessMode extends readonly TokenTypes.Theme.Mode.BrightnessOption[] = readonly TokenTypes.Theme.Mode.BrightnessOption[],
            T_ThemeContrastMode extends readonly TokenTypes.Theme.Mode.ContrastOption[] = readonly TokenTypes.Theme.Mode.ContrastOption[],

            T_Keyword_Universal extends string = string,
            T_Keyword_Text extends string = string,
            T_Keyword_Background extends string = string,
        > = {
            name: T_ThemeName;

            brightness: T_ThemeBrightnessMode;
            contrast: T_ThemeContrastMode;

            variations: {
                universal: T_Keyword_Universal;
                text: T_Keyword_Text;
                background: T_Keyword_Background;
            };
        };
    }

    export type TypeParams<
        T_ColourTypes extends Colour.TypeParams = Colour.TypeParams,
        T_ThemeTypes extends Theme.TypeParams = Theme.TypeParams,
        T_ExtraIconNames extends string = string,
        T_LogoNames extends string = string,
        T_PhotosTypes extends Photos.TypeParams = Photos.TypeParams,
        T_StyleTypes extends Style.TypeParams = Style.TypeParams,
    > = {
        colour: T_ColourTypes;
        iconNames: T_ExtraIconNames;
        logoNames: T_LogoNames;
        photos: T_PhotosTypes;
        style: T_StyleTypes;
        theme: T_ThemeTypes;
    };
}

/**
 * @since 0.1.0-beta
 */
export type AnyTokenLevel =
    | WholeTokenLevel
    | '050'
    | '150'
    | '250'
    | '350'
    | '450'
    | '550'
    | '650'
    | '750'
    | '850'
    | '950';


/**
 * @since 0.1.0-alpha
 * @since 0.1.0-beta — Renamed.
 */
export type WholeTokenLevel =
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';


/**
 * @since 0.1.0-alpha
 */
export type RequiredHeadingLevels =
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10;
