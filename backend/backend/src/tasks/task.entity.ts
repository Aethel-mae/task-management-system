import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Project } from '../projects/project.entity';

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column()
  status!: string;

  @Column({ type: 'date' })
  deadline!: string;

  @ManyToOne(() => User, (user) => user.tasks)
  user!: User;

  @ManyToOne(() => Project, (project) => project.tasks)
  project!: Project;
}
