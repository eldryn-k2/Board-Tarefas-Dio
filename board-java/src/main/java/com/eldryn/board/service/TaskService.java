package com.eldryn.board.service;

import com.eldryn.board.model.Task;
import com.eldryn.board.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    private final TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    public List<Task> list() {
        return repo.findAllByOrderByUpdatedAtDesc();
    }

    public Task create(Task task) {
        task.setId(null);
        if (task.getStatus() == null) task.setStatus("todo");
        return repo.save(task);
    }

    public Optional<Task> find(Long id) {
        return repo.findById(id);
    }

    public Optional<Task> update(Long id, Task updates) {
        return repo.findById(id).map(existing -> {
            if (updates.getTitle() != null) existing.setTitle(updates.getTitle());
            if (updates.getDescription() != null) existing.setDescription(updates.getDescription());
            if (updates.getStatus() != null && (updates.getStatus().equals("todo") || updates.getStatus().equals("doing") || updates.getStatus().equals("done"))) {
                existing.setStatus(updates.getStatus());
            }
            return repo.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }
}
