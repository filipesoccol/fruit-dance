
import styles from '@/styles/Modal.module.scss'

interface Props {
    children: string | JSX.Element | JSX.Element[]
    icon?: boolean
    onClick?: () => void
}

export default function Button({ children, icon, onClick }: Props) {
    return (
        <div className={styles.buttonBase} onClick={onClick}>
            <button className={icon ? styles.icon : ''}>{children}</button>
        </div>
    )
}