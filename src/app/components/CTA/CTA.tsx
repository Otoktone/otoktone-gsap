import Link from 'next/link';
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react';
import type { LinkProps } from 'next/link';
import styles from './CTA.module.scss';

type CTACommonProps = {
    children: ReactNode;
    className?: string;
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
    const className = [styles.cta, props.className]
        .filter(Boolean)
        .join(' ');

    if (props.href !== undefined) {
        const { href, children, ...linkProps } = props;

        return (
            <Link {...linkProps} href={href} className={className}>
                {children}
            </Link>
        );
    }

    const { children, ...buttonProps } = props as CTAButtonProps;

    return (
        <button {...buttonProps} className={className}>
            {children}
        </button>
    );
};

export default CTA;
