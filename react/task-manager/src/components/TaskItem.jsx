import {
  ListItem,
  Checkbox,
  IconButton,
  ListItemText
} from '@mui/material';

const TaskItem = ({ task, onDelete, onToggle }) => {
  return (
    <ListItem
      secondaryAction={
        <IconButton onClick={() => onDelete(task.id)}>
            Delete
        </IconButton>
      }
    >
      <Checkbox
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <ListItemText
        primary={task.title}
        secondary={task.description}
        sx={{
          textDecoration: task.completed ? 'line-through' : 'none'
        }}
      />
    </ListItem>
  );
};

export default TaskItem;
