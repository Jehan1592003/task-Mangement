import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
//import { TaskService } from '../../../services/task.service';
import{ TaskService } from '../../services/task.service'
import { Task } from '../../task.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-task-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css']
})
export class TaskDetailsComponent implements OnInit {
  task: Task | null = null;
  errorMessage = '';
  isLoading = true;

  constructor(private taskService: TaskService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.taskService.getTaskById(id).subscribe({
      next: (data: Task) => {
        this.task = data;
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = `Error: ${error.message}`;
        this.isLoading = false;
      }
    });
  }
}