import { useState, useEffect, useContext } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { GripVertical, Clock, MapPin, Trash2 } from 'lucide-react';
import { TripContext } from '../context/TripContext';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function DragDropItinerary({ tripId }) {
  const { itinerary, addItineraryItem, updateItineraryItem, deleteItineraryItem } = useContext(TripContext);
  const { role } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', description: '', date: '', time: '', order: 0 });

  useEffect(() => {
    // Sort itinerary by order
    const sorted = [...itinerary].sort((a, b) => a.order - b.order);
    setItems(sorted);
  }, [itinerary]);

  const onDragEnd = async (result) => {
    if (!result.destination) return;
    const itemsCopy = Array.from(items);
    const [reorderedItem] = itemsCopy.splice(result.source.index, 1);
    itemsCopy.splice(result.destination.index, 0, reorderedItem);

    // Optimistic UI update
    setItems(itemsCopy);

    try {
      // Update order in Backend
      await Promise.all(itemsCopy.map((item, index) => 
        updateItineraryItem(item.id, { order: index })
      ));
      toast.success("Itinerary reordered successfully");
    } catch (e) {
      toast.error("Failed to reorder itinerary");
      setItems(itinerary); // Revert on failure
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.title) return;
    try {
      await addItineraryItem({ ...newItem, order: items.length });
      setShowAdd(false);
      setNewItem({ title: '', description: '', date: '', time: '', order: 0 });
      toast.success("Activity added!");
    } catch (e) {
      toast.error("Error adding activity");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this activity?")) {
      try {
        await deleteItineraryItem(id);
        toast.success("Activity removed");
      } catch (e) {
        toast.error("Failed to remove activity");
      }
    }
  };

  const isEditor = role === 'Trip Planner' || role === 'Admin' || role === 'Traveler';

  return (
    <div className="itinerary-container">
      <div className="itinerary-header">
        <h2>Itinerary Schedule</h2>
        {isEditor && (
          <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
            + Add Activity
          </button>
        )}
      </div>

      {showAdd && (
        <form className="add-item-form" onSubmit={handleAddItem}>
          <input 
            className="input-field" 
            type="text" 
            placeholder="Activity Title" 
            required 
            value={newItem.title} 
            onChange={e => {
              e.target.setCustomValidity("");
              setNewItem({...newItem, title: e.target.value});
            }}
            onInvalid={(e) => e.target.setCustomValidity("Please fill out this field.")}
          />
          <input className="input-field" type="text" placeholder="Location/Description" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} />
          <div className="form-row">
             <input className="input-field" type="date" value={newItem.date} onChange={e => setNewItem({...newItem, date: e.target.value})} />
             <input className="input-field" type="time" value={newItem.time} onChange={e => setNewItem({...newItem, time: e.target.value})} />
          </div>
          <button className="btn btn-secondary" type="submit">Save</button>
        </form>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="itinerary">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="itinerary-list">
              {items.map((item, index) => (
                <Draggable key={item.id} draggableId={item.id} index={index} isDragDisabled={!isEditor}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`itinerary-item ${snapshot.isDragging ? 'dragging' : ''}`}
                    >
                      <div className="drag-handle" {...provided.dragHandleProps}>
                        <GripVertical size={20} />
                      </div>
                      <div className="item-content">
                        <h3>{item.title}</h3>
                        <p className="item-meta">
                          {item.time && <span><Clock size={14}/> {item.time}</span>}
                          {item.date && <span> • {new Date(item.date).toLocaleDateString()}</span>}
                          {item.description && <span><MapPin size={14}/> {item.description}</span>}
                        </p>
                      </div>
                      {isEditor && (
                        <button className="btn-icon danger" onClick={() => handleDelete(item.id)}>
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
