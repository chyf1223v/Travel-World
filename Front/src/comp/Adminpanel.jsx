import React,{useState} from 'react';
import './Adminpanel.css';
import {  FaPlane, FaHotel, FaHome, FaGift, FaTrain, FaBus, FaTaxi, FaMoneyBillWave, FaShieldAlt, FaAlignLeft , FaBell } from "react-icons/fa";


function Adminpanel() {
  const [activeSection, setActiveSection] = useState('dashboard');
  
  const [sections, setSections] = useState({
    flights: { 
      title: 'Flights', 
      icon: <FaPlane/>, 
      items: [] 
    },
    hotels: { 
      title: 'Hotels', 
      icon: <FaHotel/>, 
      items: [] 
    },
    homestays: { 
      title: 'Homestays', 
      icon: < FaHome/>, 
      items: [] 
    },
    holiday: { 
      title: 'Holiday Packages', 
      icon: <FaGift/>, 
      items: [] 
    },
    trains: { 
      title: 'Trains', 
      icon:<FaTrain/>, 
      items: [] 
    },
    buses: { 
      title: 'Buses', 
      icon: <FaBus/>, 
      items: [] 
    },
    cabs: { 
      title: 'Cabs', 
      icon:<FaTaxi/>, 
      items: [] 
    },
    currency: { 
      title: 'Credit Card & Currency', 
      icon:<FaMoneyBillWave/>, 
      items: [] 
    },
    insurance: { 
      title: 'Insurance', 
      icon:<FaShieldAlt/>, 
      items: [] 
    }
  });
   
  const handleDeleteItem = (section, itemId) => {
    setSections(prevSections => {
      const updatedItems = prevSections[section].items.filter(item => item.id !== itemId);
      return {
        ...prevSections,
        [section]: {
          ...prevSections[section],
          items: updatedItems}
      };
    });
  };

  const handleToggleItemStatus = (section, itemId) => {
    setSections(prevSections => {
      const updatedItems = prevSections[section].items.map(item => 
        item.id === itemId ? { ...item, active: !item.active } : item
      );
      return {
        ...prevSections,
        [section]: {
          ...prevSections[section],
          items: updatedItems
        }
      };
    });
  };

  const handleAddItem = (section, newItem) => {
    setSections(prevSections => {
      const newId = prevSections[section].items.length > 0 
        ? Math.max(...prevSections[section].items.map(item => item.id)) + 1 
        : 1;
      return {
        ...prevSections,
        [section]: {
          ...prevSections[section],
          items: [...prevSections[section].items, { id: newId, ...newItem, active: true }]
        }
      };
    });
  };

  const handleEditItem = (section, itemId, updatedData) => {
    setSections(prevSections => {
      const updatedItems = prevSections[section].items.map(item => 
        item.id === itemId ? { ...item, ...updatedData } : item
      );
      return {
        ...prevSections,
        [section]: {
          ...prevSections[section],
          items: updatedItems
        }
      };
    });
  };

  return (
    <div className="admin-panel">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <MainContent 
        activeSection={activeSection} 
        sections={sections} 
        onDeleteItem={handleDeleteItem}
        onToggleStatus={handleToggleItemStatus}
        onAddItem={handleAddItem}
        onEditItem={handleEditItem}/>
    </div>
  );
}

function Sidebar({ activeSection, setActiveSection }) {
  const menuItems = [
    { id: 'dashboard', title: 'Dashboard', icon:<FaAlignLeft/>},
    { id: 'flights', title: 'Flights', icon:<FaPlane/>},
    { id: 'hotels', title: 'Hotels', icon:<FaHotel/>},
    { id: 'homestays', title: 'Homestays', icon:<FaHome/>},
    { id: 'holiday', title: 'Holiday Packages', icon:<FaGift/>},
    { id: 'trains', title: 'Trains', icon:<FaTrain/>},
    { id: 'buses', title: 'Buses', icon:<FaBus/>},
    { id: 'cabs', title: 'Cabs', icon:<FaTaxi/>},
    { id: 'currency', title: 'Credit Card & Currency', icon:<FaMoneyBillWave/>},
    { id: 'insurance', title: 'Insurance', icon:<FaShieldAlt/>},
    { id: 'settings', title: 'Settings', icon: '⚙️' },
  ];

  return (
    <div className="sidebar">
      <div className="logo">
        <h2>Travel Admin</h2>
      </div>
      <nav className="menu">
        <ul>
          {menuItems.map(item => (
            <li key={item.id} 
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => setActiveSection(item.id)}>
              <span className="icon">{item.icon}</span>
              <span className="title">{item.title}</span>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function MainContent({ activeSection, sections, onDeleteItem, onToggleStatus, onAddItem, onEditItem }) {
  const sectionTitle = activeSection === 'dashboard' 
    ? 'Dashboard' 
    : activeSection === 'settings' 
      ? 'Settings' 
      : sections[activeSection]?.title || '';

  return (
    <div className="main-content">
      <Header sectionTitle={sectionTitle} />
      <div className="content-container">
        {activeSection === 'dashboard' ? (
          <Dashboard sections={sections} />
        ) : activeSection === 'settings' ? (
          <Settings/>
        ) : (
          <SectionManager 
            section={activeSection} 
            sectionData={sections[activeSection]} 
            onDeleteItem={onDeleteItem}
            onToggleStatus={onToggleStatus}
            onAddItem={onAddItem}
            onEditItem={onEditItem}/>
        )}
      </div>
    </div>
  );
}

function Header({ sectionTitle }) {
  return (
    <header className="header">
      <h2>{sectionTitle}</h2>
      <div className="user-info">
        <span className="notification">< FaBell/></span>
        <div className="user">
          <span className="avatar">👤</span>
          <span className="name">Admin</span>
        </div>
      </div>
    </header>
  );
}

function Dashboard({ sections }) {
  const totalItems = Object.values(sections).reduce(
    (sum, section) => sum + section.items.length, 0
  );
  
  const activeItems = Object.values(sections).reduce(
    (sum, section) => sum + section.items.filter(item => item.active).length, 0
  );

  return (
    <div className="dashboard">
      <h3>Welcome to Travel Booking Admin Panel</h3>
      <div className="stats-container">
        <div className="stat-card">
          <h4>Total Sections</h4>
          <p>{Object.keys(sections).length}</p>
        </div>

        <div className="stat-card">
          <h4>Total Items</h4>
          <p>{totalItems}</p>
        </div>

        <div className="stat-card">
          <h4>Active Items</h4>
          <p>{activeItems}</p>
        </div>

        <div className="stat-card">
          <h4>Inactive Items</h4>
          <p>{totalItems - activeItems}</p>
        </div>
      </div>

      <div className="section-overview">
        <h3>Section Overview</h3>
        {totalItems === 0 ? (
          <div className="no-items">No products have been added yet. Start by adding products in their respective sections.</div>
        ) : (
          <table className="overview-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Items</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(sections).map(([key, section]) => (
                section.items.length > 0 && (
                  <tr key={key}>
                    <td>
                      <span className="section-icon">{section.icon}</span>
                      {section.title}
                    </td>
                    <td>{section.items.length}</td>
                    <td>{section.items.filter(item => item.active).length}</td>
                  </tr>
                )
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function SectionManager({ section, sectionData, onDeleteItem, onToggleStatus, onAddItem, onEditItem }) {
  const [newItem, setNewItem] = useState({ 
    name: '', 
    description: '', 
    price: '', 
    reviews: '', 
    imageUrl: '' 
  });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editItemId, setEditItemId] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const handleInputChange = (e) => {
    setNewItem({ ...newItem, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImagePreview(event.target.result);
        setNewItem({...newItem, imageUrl: event.target.result});
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      onEditItem(section, editItemId, newItem);
      setIsEditing(false);
      setEditItemId(null);
    } else {
      onAddItem(section, newItem);
    }
    setNewItem({ name: '', description: '', price: '', reviews: '', imageUrl: '' });
    setImagePreview('');
    setIsFormVisible(false);
  };

  const startEditing = (item) => {
    setIsEditing(true);
    setEditItemId(item.id);
    setNewItem({
      name: item.name,
      description: item.description || '',
      price: item.price || '',
      reviews: item.reviews || '',
      imageUrl: item.imageUrl || ''
    });
    setImagePreview(item.imageUrl || '');
    setIsFormVisible(true);
  };

  const cancelForm = () => {
    setIsFormVisible(false);
    setIsEditing(false);
    setEditItemId(null);
    setNewItem({ name: '', description: '', price: '', reviews: '', imageUrl: '' });
    setImagePreview('');
  };

  if (!sectionData) return <div>Section not found</div>;

  return (
    <div className="section-manager">
      <div className="section-header">
        <h3>{sectionData.title} Management</h3>
        {!isFormVisible ? (
          <button className="add-btn" onClick={() => setIsFormVisible(true)}>
            Add New Item
          </button>
        ) : null}
      </div>

      {isFormVisible && (
        <div className="add-form-container">
          <form onSubmit={handleSubmit} className="add-form">
            <h4>{isEditing ? 'Edit Item' : 'Add New Item'}</h4>
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input type="text" id="name" 
                name="name" 
                value={newItem.name} 
                onChange={handleInputChange} 
                required/>
            </div>
            
            <div className="form-group">
              <label htmlFor="image">Product Image</label>
              <input  type="file" id="image"  name="image" 
                accept="image/*"
                onChange={handleImageChange}/>
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" style={{maxWidth: '200px', marginTop: '10px'}}/>
                </div>
              )}
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea  id="description"  name="description" 
                value={newItem.description} 
                onChange={handleInputChange}/>
            </div>

            <div className="form-group">
              <label htmlFor="price">Price</label>
              <input  type="text" id="price" 
                name="price" 
                value={newItem.price} 
                onChange={handleInputChange}/>
            </div>
            
            {section === 'hotels' && (
              <div className="form-group">
                <label htmlFor="reviews">Reviews</label>
                <input type="text" id="reviews" 
                  name="reviews" 
                  value={newItem.reviews} 
                  onChange={handleInputChange}/>
              </div>
            )}

            <div className="form-buttons">
              <button type="submit" className="submit-btn">
                {isEditing ? 'Update Item' : 'Add Item'}
              </button>
              <button type="button" className="cancel-btn" onClick={cancelForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="items-container">
        {sectionData.items.length === 0 ? (
          <div className="no-items">No items found in this section. Add some items to get started.</div>
        ) : (
          <table className="items-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                {section === 'hotels' && <th>Reviews</th>}
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead> 
            <tbody>

              {sectionData.items.map(item => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.name} style={{width: '50px', height: '50px', objectFit: 'cover'}} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </td>
                  <td>{item.name}</td>
                  <td>{item.description}</td>
                  <td>{item.price}</td>
                  {section === 'hotels' && <td>{item.reviews}</td>}
                  <td>
                    <span className={`status ${item.active ? 'active' : 'inactive'}`}>
                      {item.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>

                  <td className="actions">
                    <button className="edit-btn"
                      onClick={() => startEditing(item)}>
                      Edit
                    </button>

                    <button 
                      className={`status-btn ${item.active ? 'deactivate' : 'activate'}`}
                      onClick={() => onToggleStatus(section, item.id)}>
                      {item.active ? 'Deactivate' : 'Activate'}
                    </button>

                    <button className="delete-btn" onClick={() => {
                        if (window.confirm('Are you sure you want to delete this item?')) {
                          onDeleteItem(section, item.id);
                        }}}>
                      Delete
                    </button>

                  </td>
                </tr>
                 ))}
                  </tbody>
              </table>
           )}
      </div>
    </div>
  );
}

function Settings() {
  const [settings, setSettings] = useState({
    siteName: 'Travel Booking Admin',
    logoFile: null,
    theme: 'light',
    language: 'english',
    notifications: true,
    emailUpdates: true
  });
  const [logoPreview, setLogoPreview] = useState('');

  const handleSettingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoPreview(event.target.result);
      };
      reader.readAsDataURL(file);
      
      setSettings(prev => ({
        ...prev,
        logoFile: file
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings">
      <h3>System Settings</h3>
      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="siteName">Site Name</label>
          <input type="text" id="siteName"  name="siteName"
            value={settings.siteName}
            onChange={handleSettingChange}/>
        </div>
        <div className="form-group">
          <label htmlFor="logo">Logo</label>
          <input type="file" id="logo" name="logo"
            accept="image/*"
            onChange={handleFileChange}/>
          {logoPreview && (
            <div className="logo-preview">
              <img src={logoPreview} alt="Logo Preview" style={{maxWidth: '200px', marginTop: '10px'}} />
            </div>
          )}
          {settings.logoFile && <p className="file-selected">File selected: {settings.logoFile.name}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="theme">Theme</label>
          <select id="theme" name="theme"
            value={settings.theme}
            onChange={handleSettingChange}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="language">Language</label>
          <select id="language" name="language"
            value={settings.language}
            onChange={handleSettingChange}>
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
            <option value="hindi">Hindi</option>
          </select>
        </div>
        <div className="form-group checkbox">
          <input type="checkbox" id="notifications" name="notifications"
            checked={settings.notifications}
            onChange={handleSettingChange}/>
          <label htmlFor="notifications">Enable notifications</label>
        </div>
        <div className="form-group checkbox">
          <input type="checkbox" id="emailUpdates"
            name="emailUpdates"
            checked={settings.emailUpdates}
            onChange={handleSettingChange}/>
          <label htmlFor="emailUpdates">Receive email updates</label>
        </div>
        <button type="submit" className="save-btn">Save Settings</button>
      </form>
    </div>
  );
}

export default Adminpanel;