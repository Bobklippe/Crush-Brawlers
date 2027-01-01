/** Nur dieser Clan entwickelt mit und darf aus den Editoren Post schicken, das prüft auch der Server. */
export const istTeam = (name: string): boolean => /^hensokai(games)?$/.test(name.toLowerCase().replace(/[^a-z]/g, ''));
