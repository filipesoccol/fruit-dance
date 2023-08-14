import React, { useEffect } from 'react';
import styles from '../styles/Home.module.scss'


interface Props {
    dataAdSlot: string
}

export default function AdsComponent({ dataAdSlot }: Props) {

    useEffect(() => {

        try {
            //@ts-ignore
            (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch { }

    }, []);

    return (
        <>
            <ins className={styles.adsbygoogle}
                style={{ display: "block" }}
                data-ad-client="ca-pub-7528283551985466"
                data-ad-slot={dataAdSlot}
                data-ad-format="auto"
                data-full-width-responsive="true">
            </ins>
        </>
    );
};