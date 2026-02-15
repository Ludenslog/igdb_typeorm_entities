import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Game } from "./game.entity";

/**
 * Alternative and international game titles
 *
 * https://api.igdb.com/v4/alternative_names
 * @see https://api-docs.igdb.com/#alternative-name
 */
@Entity("alternative_names")
export class AlternativeName {
  @PrimaryColumn()
  id!: number;

  /** Hash of the object */
  @Column({ type: "uuid", nullable: true, comment: "Hash of the object" })
  checksum?: string;

  /** A description of what kind of alternative name it is (Acronym, Working title, Japanese title etc) */
  @Column({ type: "varchar", nullable: true, comment: "A description of what kind of alternative name it is (Acronym, Working title, Japanese title etc)" })
  comment?: string;

  /** The game this alternative name is associated with */
  @ManyToOne(() => Game, { nullable: true })
  @JoinColumn({ name: "game_id" })
  game?: Game;

  /** An alternative name */
  @Column({ type: "varchar", nullable: true, comment: "An alternative name" })
  name?: string;
}
