import { createContext, useContext } from "react";

const ModalContext = createContext({ closeModal: () => {} });
const useModal = () => useContext(ModalContext);

export { ModalContext, useModal };
