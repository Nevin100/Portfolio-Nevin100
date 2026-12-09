import { create } from "zustand";

// Which home page section is currently in view, so the nav can mark it.
const useActiveSection = create((set) => ({
  active: "top",
  setActive: (active) => set({ active }),
}));

export default useActiveSection;
