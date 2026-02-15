import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Game } from "./game.entity";
import { GameLocalization } from "./game-localization.entity";

/**
 * The cover art of games
 *
 * https://api.igdb.com/v4/covers
 * @see https://api-docs.igdb.com/#cover
 */
@Entity("covers")
export class Cover {
  @PrimaryColumn()
  id!: number;

  @Column({ type: "boolean", nullable: true })
  alpha_channel?: boolean;

  @Column({ type: "boolean", nullable: true })
  animated?: boolean;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** The game this cover is associated with. If it is empty then this cover belongs to a game_localization, which can be found under game_localization field */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** The game localization this cover might be associated with */
  @ManyToOne(() => GameLocalization, { nullable: true })
  @JoinColumn({ name: "game_localization_id" })
  game_localization?: GameLocalization;

  /** The height of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The height of the image in pixels" })
  height?: number;

  /** The ID of the image used to construct an IGDB image link */
  @Column({ type: "varchar", nullable: true, comment: "The ID of the image used to construct an IGDB image link" })
  image_id?: string;

  /** The website address (URL) of the item */
  @Column({ type: "varchar", nullable: true, comment: "The website address (URL) of the item" })
  url?: string;

  /** The width of the image in pixels */
  @Column({ type: "int", nullable: true, comment: "The width of the image in pixels" })
  width?: number;
}
