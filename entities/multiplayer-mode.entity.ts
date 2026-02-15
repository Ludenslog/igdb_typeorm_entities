import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Game } from "./game.entity";
import { Platform } from "./platform.entity";

/**
 * Data about the supported multiplayer types
 *
 * https://api.igdb.com/v4/multiplayer_modes
 * @see https://api-docs.igdb.com/#multiplayer-mode
 */
@Entity("multiplayer_modes")
export class MultiplayerMode {
  @PrimaryColumn()
  id!: number;

  /** True if the game supports campaign coop */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports campaign coop" })
  campaigncoop?: boolean;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** True if the game supports drop in/out multiplayer */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports drop in/out multiplayer" })
  dropin?: boolean;

  /** The game this multiplayer mode is associated with */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** True if the game supports LAN coop */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports LAN coop" })
  lancoop?: boolean;

  /** True if the game supports offline coop */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports offline coop" })
  offlinecoop?: boolean;

  /** Maximum number of offline players in offline coop */
  @Column({ type: "int", nullable: true, comment: "Maximum number of offline players in offline coop" })
  offlinecoopmax?: number;

  /** Maximum number of players in offline multiplayer */
  @Column({ type: "int", nullable: true, comment: "Maximum number of players in offline multiplayer" })
  offlinemax?: number;

  /** True if the game supports online coop */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports online coop" })
  onlinecoop?: boolean;

  /** Maximum number of online players in online coop */
  @Column({ type: "int", nullable: true, comment: "Maximum number of online players in online coop" })
  onlinecoopmax?: number;

  /** Maximum number of players in online multiplayer */
  @Column({ type: "int", nullable: true, comment: "Maximum number of players in online multiplayer" })
  onlinemax?: number;

  /** The platform this multiplayer mode refers to */
  @ManyToOne(() => Platform, { nullable: true })
  @JoinColumn({ name: "platform_id" })
  platform?: Platform;

  /** True if the game supports split screen, offline multiplayer */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports split screen, offline multiplayer" })
  splitscreen?: boolean;

  /** True if the game supports split screen, online multiplayer */
  @Column({ type: "boolean", nullable: true, comment: "True if the game supports split screen, online multiplayer" })
  splitscreenonline?: boolean;
}
