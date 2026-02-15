import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { GameCategoryEnum, GameStatusEnum } from "../enums";
import { AgeRating } from "./age-rating.entity";
import { AlternativeName } from "./alternative-name.entity";
import { Artwork } from "./artwork.entity";
import { Collection } from "./collection.entity";
import { Cover } from "./cover.entity";
import { ExternalGame } from "./external-game.entity";
import { Franchise } from "./franchise.entity";
import { GameEngine } from "./game-engine.entity";
import { GameLocalization } from "./game-localization.entity";
import { GameMode } from "./game-mode.entity";
import { GameStatus } from "./game-status.entity";
import { GameType } from "./game-type.entity";
import { Genre } from "./genre.entity";
import { InvolvedCompany } from "./involved-company.entity";
import { Keyword } from "./keyword.entity";
import { LanguageSupport } from "./language-support.entity";
import { MultiplayerMode } from "./multiplayer-mode.entity";
import { Platform } from "./platform.entity";
import { PlayerPerspective } from "./player-perspective.entity";
import { ReleaseDate } from "./release-date.entity";
import { Screenshot } from "./screenshot.entity";
import { Theme } from "./theme.entity";
import { GameVideo } from "./game-video.entity";
import { Website } from "./website.entity";

/**
 * Video Games!
 *
 * https://api.igdb.com/v4/games
 * @see https://api-docs.igdb.com/#game
 */
@Entity("games")
export class Game {
  @PrimaryColumn()
  id!: number;

  /** The PEGI rating */
  @ManyToMany(() => AgeRating)
  @JoinTable({ name: "games_age_ratings" })
  age_ratings?: AgeRating[];

  /** Rating based on external critic scores */
  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true, comment: "Rating based on external critic scores" })
  aggregated_rating?: number;

  /** Number of external critic scores */
  @Column({ type: "int", nullable: true, comment: "Number of external critic scores" })
  aggregated_rating_count?: number;

  /** Alternative names for this game */
  @ManyToMany(() => AlternativeName)
  @JoinTable({ name: "games_alternative_names" })
  alternative_names?: AlternativeName[];

  /** Artworks of this game */
  @ManyToMany(() => Artwork)
  @JoinTable({ name: "games_artworks" })
  artworks?: Artwork[];

  /** The bundles this game is a part of */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_bundles" })
  bundles?: Game[];

  /** @deprecated Use game_type instead */
  @Column({ type: "int", nullable: true, comment: "Use game_type instead" })
  category?: GameCategoryEnum | number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** @deprecated Use collections instead */
  @ManyToOne(() => Collection, { nullable: true })
  @JoinColumn({ name: "collection_id" })
  collection?: Collection;

  /** The collections that this game is in. */
  @ManyToMany(() => Collection)
  @JoinTable({ name: "games_collections" })
  collections?: Collection[];

  /** The cover of this game */
  @ManyToOne(() => Cover, { nullable: true })
  @JoinColumn({ name: "cover_id" })
  cover?: Cover;

  /** Date this was initially added to the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "Date this was initially added to the IGDB database" })
  created_at?: number;

  /** DLCs for this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_dlcs" })
  dlcs?: Game[];

  /** Expanded games of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_expanded_games" })
  expanded_games?: Game[];

  /** Expansions of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_expansions" })
  expansions?: Game[];

  /** External IDs this game has on other services */
  @ManyToMany(() => ExternalGame)
  @JoinTable({ name: "games_external_games" })
  external_games?: ExternalGame[];

  /** The first release date for this game */
  @Column({ type: "bigint", nullable: true, comment: "The first release date for this game" })
  first_release_date?: number;

  /** @deprecated - To be removed */
  @Column({ type: "int", nullable: true, comment: "- To be removed" })
  follows?: number;

  /** Forks of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_forks" })
  forks?: Game[];

  /** The main franchise */
  @ManyToOne(() => Franchise, { nullable: true })
  @JoinColumn({ name: "franchise_id" })
  franchise?: Franchise;

  /** Other franchises the game belongs to */
  @ManyToMany(() => Franchise)
  @JoinTable({ name: "games_franchises" })
  franchises?: Franchise[];

  /** The game engine used in this game */
  @ManyToMany(() => GameEngine)
  @JoinTable({ name: "games_game_engines" })
  game_engines?: GameEngine[];

  /** Supported game localizations for this game. A region can have at most one game localization for a given game */
  @ManyToMany(() => GameLocalization)
  @JoinTable({ name: "games_game_localizations" })
  game_localizations?: GameLocalization[];

  /** Modes of gameplay */
  @ManyToMany(() => GameMode)
  @JoinTable({ name: "games_game_modes" })
  game_modes?: GameMode[];

  /** The status of the games release */
  @ManyToOne(() => GameStatus, { nullable: true })
  @JoinColumn({ name: "game_status_id" })
  game_status?: GameStatus;

  /** The type of game */
  @ManyToOne(() => GameType, { nullable: true })
  @JoinColumn({ name: "game_type_id" })
  game_type?: GameType;

  /** Genres of the game */
  @ManyToMany(() => Genre)
  @JoinTable({ name: "games_genres" })
  genres?: Genre[];

  /** Number of follows a game gets before release */
  @Column({ type: "int", nullable: true, comment: "Number of follows a game gets before release" })
  hypes?: number;

  /** Companies who developed this game */
  @ManyToMany(() => InvolvedCompany)
  @JoinTable({ name: "games_involved_companies" })
  involved_companies?: InvolvedCompany[];

  /** Associated keywords */
  @ManyToMany(() => Keyword)
  @JoinTable({ name: "games_keywords" })
  keywords?: Keyword[];

  /** Supported Languages for this game */
  @ManyToMany(() => LanguageSupport)
  @JoinTable({ name: "games_language_supports" })
  language_supports?: LanguageSupport[];

  /** Multiplayer modes for this game */
  @ManyToMany(() => MultiplayerMode)
  @JoinTable({ name: "games_multiplayer_modes" })
  multiplayer_modes?: MultiplayerMode[];

  @Column({ type: "varchar", nullable: true })
  name?: string;

  /** If a DLC, expansion or part of a bundle, this is the main game or bundle */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "parent_game_id" })
  parent_game?: Game;

  /** Platforms this game was released on */
  @ManyToMany(() => Platform)
  @JoinTable({ name: "games_platforms" })
  platforms?: Platform[];

  /** The main perspective of the player */
  @ManyToMany(() => PlayerPerspective)
  @JoinTable({ name: "games_player_perspectives" })
  player_perspectives?: PlayerPerspective[];

  /** Ports of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_ports" })
  ports?: Game[];

  /** Average IGDB user rating */
  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true, comment: "Average IGDB user rating" })
  rating?: number;

  /** Total number of IGDB user ratings */
  @Column({ type: "int", nullable: true, comment: "Total number of IGDB user ratings" })
  rating_count?: number;

  /** Release dates of this game */
  @ManyToMany(() => ReleaseDate)
  @JoinTable({ name: "games_release_dates" })
  release_dates?: ReleaseDate[];

  /** Remakes of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_remakes" })
  remakes?: Game[];

  /** Remasters of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_remasters" })
  remasters?: Game[];

  /** Screenshots of this game */
  @ManyToMany(() => Screenshot)
  @JoinTable({ name: "games_screenshots" })
  screenshots?: Screenshot[];

  /** Similar games */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_similar_games" })
  similar_games?: Game[];

  /** A url-safe, unique, lower-case version of the name */
  @Column({ type: "varchar", nullable: true, comment: "A url-safe, unique, lower-case version of the name" })
  slug?: string;

  /** Standalone expansions of this game */
  @ManyToMany(() => Game)
  @JoinTable({ name: "games_standalone_expansions" })
  standalone_expansions?: Game[];

  /** @deprecated Use game_status instead */
  @Column({ type: "int", nullable: true, comment: "Use game_status instead" })
  status?: GameStatusEnum | number;

  /** A short description of a games story */
  @Column({ type: "varchar", nullable: true, comment: "A short description of a games story" })
  storyline?: string;

  /** A description of the game */
  @Column({ type: "varchar", nullable: true, comment: "A description of the game" })
  summary?: string;

  /** Related entities in the IGDB API */
  @Column({ type: "simple-array", nullable: true, comment: "Related entities in the IGDB API" })
  tags?: number[];

  /** Themes of the game */
  @ManyToMany(() => Theme)
  @JoinTable({ name: "games_themes" })
  themes?: Theme[];

  /** Average rating based on both IGDB user and external critic scores */
  @Column({ type: "decimal", precision: 10, scale: 2, nullable: true, comment: "Average rating based on both IGDB user and external critic scores" })
  total_rating?: number;

  /** Total number of user and external critic scores */
  @Column({ type: "int", nullable: true, comment: "Total number of user and external critic scores" })
  total_rating_count?: number;

  /** The last date this entry was updated in the IGDB database */
  @Column({ type: "bigint", nullable: true, comment: "The last date this entry was updated in the IGDB database" })
  updated_at?: number;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** If a version, this is the main game */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "version_parent_id" })
  version_parent?: Game;

  /** Title of this version (i.e Gold edition) */
  @Column({ type: "varchar", nullable: true, comment: "Title of this version (i.e Gold edition)" })
  version_title?: string;

  /** Videos of this game */
  @ManyToMany(() => GameVideo)
  @JoinTable({ name: "games_videos" })
  videos?: GameVideo[];

  /** Websites associated with this game */
  @ManyToMany(() => Website)
  @JoinTable({ name: "games_websites" })
  websites?: Website[];
}
