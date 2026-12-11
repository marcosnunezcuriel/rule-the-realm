import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

import AlbumBookPage from "./AlbumBookPage";
import CardDetail from "./CardDetail";
import {
    albumBackCoverPosition,
    albumPages,
    getAlbumSpread,
} from "../../data/album/albumPages";
import type { CardId, RegisteredCard } from "../../data/album/cardDefinitions";
import { assetUrl } from "../../utils/assetUrl";

import "../../styles/album/AlbumBook.css";

const FRONT = "/assets/album/book/album-cover.webp";
const BACK = "/assets/album/book/album-cover-back.webp";
const OPEN = "/assets/album/book/album-open.webp";
// Coinciden con las duraciones de las animaciones CSS.
const COVER_DURATION = 1450;
const PAGE_DURATION = 1100;

type AlbumBookProps = {
    collectedCardIds: readonly CardId[];
    position: number;
    onPositionChange: (position: number) => void;
};

function CoverImage({ back = false }: { back?: boolean }) {
    return (
        <img
            className="album-screen__cover"
            src={assetUrl(back ? BACK : FRONT)}
            alt={back ? "Contraportada del álbum de Astaria" : "Portada del álbum de Astaria"}
            draggable={false}
        />
    );
}

function AlbumBook({
    collectedCardIds,
    position,
    onPositionChange,
}: AlbumBookProps) {
    const [target, setTarget] = useState<number | null>(null);
    const [selectedCard, setSelectedCard] = useState<RegisteredCard | null>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const collected = new Set(collectedCardIds);
    const isTurning = target !== null;
    const isCover = position === 0 || position === albumBackCoverPosition;
    const targetIsCover = target === 0 || target === albumBackCoverPosition;
    const isCoverTurn = isTurning && (isCover || targetIsCover);
    const backCover = position === albumBackCoverPosition || target === albumBackCoverPosition;
    const forward = target !== null && target > position;
    const current = getAlbumSpread(position);
    const destination = getAlbumSpread(target ?? position);
    const coverSpread = isCover ? destination : current;

    // La animación puede finalizar por evento, pulsación o tiempo de seguridad.
    // El efecto se cancela al salir de la pantalla o al terminar el giro.
    useEffect(() => {
        if (target === null) {
            return;
        }

        const timeout = window.setTimeout(() => {
            onPositionChange(target);
            setTarget(null);
        }, (isCoverTurn ? COVER_DURATION : PAGE_DURATION) + 100);

        return () => window.clearTimeout(timeout);
    }, [target, isCoverTurn, onPositionChange]);

    function finishTurn() {
        if (target !== null) {
            if (stageRef.current?.contains(document.activeElement)) {
                stageRef.current.focus();
            }
            onPositionChange(target);
            setTarget(null);
        }
    }

    function turn(direction: -1 | 1) {
        if (selectedCard !== null) {
            return;
        }

        if (isTurning) {
            finishTurn();
            return;
        }

        const next = position + direction;
        if (next < 0 || next > albumBackCoverPosition) {
            return;
        }

        // Conservar un foco estable cuando desaparece el botón de portada.
        if (stageRef.current?.contains(document.activeElement)) {
            stageRef.current.focus();
        }

        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
            onPositionChange(next);
        } else {
            setTarget(next);
        }
    }

    function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (selectedCard !== null || event.altKey || event.ctrlKey || event.metaKey) {
            return;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            if (!event.repeat) {
                turn(event.key === "ArrowLeft" ? -1 : 1);
            }
        }
    }

    const visibleLeft = isCoverTurn ? coverSpread.left
        : isTurning && !forward ? destination.left : current.left;
    const visibleRight = isCoverTurn ? coverSpread.right
        : isTurning && forward ? destination.right : current.right;
    const lastPage = Math.min(position * 2, albumPages.length);
    const status = position === 0 ? "Portada"
        : position === albumBackCoverPosition ? "Contraportada"
        : `Páginas ${(position - 1) * 2 + 1}${lastPage > (position - 1) * 2 + 1 ? `–${lastPage}` : ""} de ${albumPages.length}`;
    const coverClass = isCoverTurn
        ? ` album-book__volume--${backCover ? "back" : "front"}${isCover ? "" : " album-book__volume--closing"}`
        : "";

    return (
        <section className="album-book" aria-label="Libro de cromos" onKeyDown={handleKeyDown}>
            <p className="album-book__status" aria-live="polite">{status}</p>

            <div className="album-book__viewer">
                <button
                    type="button"
                    className="album-book__arrow realm-button realm-button--hover"
                    aria-label="Página anterior"
                    disabled={!isTurning && position === 0}
                    onClick={() => turn(-1)}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M20 12H4 M4 12L11 5 M4 12L11 19" />
                    </svg>
                </button>

                <div className="album-book__viewport">
                    <div
                        ref={stageRef}
                        className={`album-book__stage${isCover && !isTurning ? " album-book__stage--closed" : ""}`}
                        tabIndex={0}
                        aria-label="Álbum. Usa las flechas izquierda y derecha para pasar las páginas."
                        onClick={(event) => {
                            if (isTurning || isCover || (event.target instanceof Element && event.target.closest("button"))) {
                                return;
                            }
                            const rect = event.currentTarget.getBoundingClientRect();
                            turn(event.clientX < rect.left + rect.width / 2 ? -1 : 1);
                        }}
                    >
                        {isCover && !isTurning ? (
                            <button
                                type="button"
                                className="album-book__cover-button"
                                aria-label={position === 0 ? "Abrir álbum" : "Abrir desde la contraportada"}
                                onClick={() => turn(position === 0 ? 1 : -1)}
                            >
                                <CoverImage back={position === albumBackCoverPosition} />
                            </button>
                        ) : (
                            <div className={`album-book__volume${coverClass}`}>
                                <div className={`album-book__base${isCoverTurn ? ` album-book__base--${backCover ? "left" : "right"}` : ""}`}>
                                    <img className="album-book__art" src={assetUrl(OPEN)} alt="" draggable={false} />
                                    <AlbumBookPage page={visibleLeft} side="left" collected={collected} interactive={!isTurning} onSelect={setSelectedCard} />
                                    <AlbumBookPage page={visibleRight} side="right" collected={collected} interactive={!isTurning} onSelect={setSelectedCard} />
                                </div>

                                {target !== null && (
                                    <div
                                        key={`${position}-${target}`}
                                        className={`album-book__leaf album-book__leaf--${isCoverTurn ? (backCover ? "back-cover" : "front-cover") : (forward ? "forward" : "backward")}${isCoverTurn && !isCover ? " album-book__leaf--reverse" : ""}`}
                                        aria-hidden="true"
                                        onAnimationEnd={(event) => {
                                            if (event.target === event.currentTarget) {
                                                finishTurn();
                                            }
                                        }}
                                    >
                                        <div className="album-book__face album-book__face--front">
                                            {isCoverTurn ? <CoverImage back={backCover} /> : (
                                                <AlbumBookPage page={forward ? current.right : current.left} side={forward ? "right" : "left"} collected={collected} sheet />
                                            )}
                                        </div>
                                        <div className="album-book__face album-book__face--back">
                                            <AlbumBookPage
                                                page={isCoverTurn ? (backCover ? coverSpread.right : coverSpread.left) : (forward ? destination.left : destination.right)}
                                                side={isCoverTurn ? (backCover ? "right" : "left") : (forward ? "left" : "right")}
                                                collected={collected}
                                                sheet
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                        {isTurning && (
                            <button
                                type="button"
                                className="album-book__finish-turn"
                                aria-label="Completar giro de página"
                                onClick={finishTurn}
                            />
                        )}
                    </div>
                </div>

                <button
                    type="button"
                    className="album-book__arrow realm-button realm-button--hover"
                    aria-label="Página siguiente"
                    disabled={!isTurning && position === albumBackCoverPosition}
                    onClick={() => turn(1)}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                    >
                        <path d="M4 12H20 M20 12L13 5 M20 12L13 19" />
                    </svg>
                </button>
            </div>

            {selectedCard !== null && (
                <CardDetail card={selectedCard} onClose={() => setSelectedCard(null)} />
            )}
        </section>
    );
}

export default AlbumBook;
