import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import type { LinkProps } from 'next/link';
import styles from './CTA.module.scss';

type CTACommonProps = {
    children: ReactNode;
    className?: string;
    variant?: 'default' | 'contact';
};

type CTALinkProps = CTACommonProps &
    Omit<
        ComponentProps<typeof Link>,
        keyof CTACommonProps | 'href' | 'type'
    > & {
        href: LinkProps['href'];
    };

type CTAButtonProps = CTACommonProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CTACommonProps> & {
        href?: never;
    };

export type CTAProps = CTALinkProps | CTAButtonProps;

const CTA = (props: CTAProps) => {
    const { variant = 'default', ...elementProps } = props;
    const className = [styles.cta, elementProps.className]
        .filter(Boolean)
        .join(' ');

    if (elementProps.href !== undefined) {
        const { href, children, ...linkProps } = elementProps;

        return (
            <Link
                {...linkProps}
                href={href}
                className={className}
                data-variant={variant}
            >
                {children}
            </Link>
        );
    }

    const { children, ...buttonProps } = elementProps as CTAButtonProps;

    return (
        <button
            {...buttonProps}
            className={className}
            data-variant={variant}
        >
            {children}
        </button>
    );
};

export default CTA;
