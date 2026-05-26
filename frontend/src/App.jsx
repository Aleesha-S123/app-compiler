import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

function App() {
  const [screen, setScreen] = useState("home");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");
  const [visibleSteps, setVisibleSteps] = useState(0);

  const buildSteps = [
    "Extracting intent",
    "Designing architecture",
    "Generating database schema",
    "Generating API schema",
    "Generating UI layout",
    "Creating auth rules",
    "Running validation",
    "Repairing inconsistencies",
    "Launching workspace",
  ];

  useEffect(() => {
    if (screen === "building") {
      setVisibleSteps(0);

      buildSteps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleSteps(index + 1);
        }, index * 350);
      });
    }
  }, [screen]);

  const buildApp = async () => {
  if (!prompt.trim()) {
    alert("Please enter an app idea first.");
    return;
  }

  setScreen("building");

  try {
    const response = await axios.post(`${API_URL}/compile`, {
      prompt: prompt,
    });

    console.log("Backend response:", response.data);

    setResult(response.data);

    setTimeout(() => {
      setScreen("workspace");
    }, 3500);
  } catch (error) {
    console.error("Full backend error:", error);

    alert(
      "Backend error. Check terminal and browser console."
    );

    setScreen("home");
  }
};

  if (screen === "home") {
    return (
      <div className="home">
        <nav className="navbar">
          <div className="logo">
            <span className="logo-dot"></span>
            AppForge
          </div>

          <div className="nav-links">
            <span>Product</span>
            <span>Use Cases</span>
            <span>Resources</span>
            <span>Pricing</span>
          </div>

          <button className="start-btn">Start Building</button>
        </nav>

        <section className="hero">
          <div className="pill-row">
            <span className="pill active">Apps</span>
            <span className="pill">AI Builder</span>
          </div>

          <h1>Turn your ideas into apps</h1>

          <p>Build functional app prototypes in minutes with just your words.</p>

          <div className="prompt-card">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the app you want to build..."
            />

            <button onClick={buildApp}>➜</button>
          </div>

          <div className="suggestions">
            <p>Not sure where to start? Try one of these:</p>

            {[
              "Build a CRM with contacts and analytics",
              "Build a travel planning app",
              "Build an inventory management app",
              "Build a project management app",
            ].map((item) => (
              <button key={item} onClick={() => setPrompt(item)}>
                {item}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (screen === "building") {
    return (
      <div className="building-screen">
        <div className="building-card">
          <div className="logo big">
            <span className="logo-dot"></span>
            AppForge
          </div>

          <h2>Building your app...</h2>
          <p>{prompt}</p>

          <div className="build-steps">
            {buildSteps.slice(0, visibleSteps).map((step) => (
              <div key={step}>✓ {step}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <Workspace
      prompt={prompt}
      result={result}
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    />
  );
}

function Workspace({ prompt, result, activeSection, setActiveSection }) {
  if (!result) {
  return (
    <div className="building-screen">
      <div className="building-card">
        <h2>No result received</h2>
        <p>The backend did not return a valid response.</p>
      </div>
    </div>
  );
}
  const [extraFeatures, setExtraFeatures] = useState([]);
  const [changeRequest, setChangeRequest] = useState("");

  const appName = result?.intent?.app_name || "Generated App";
  const entities = result?.intent?.entities || [];
  const pages = result?.ui_schema?.pages || [];

  return (
    <div className="workspace">
      <aside className="chat-panel">
        <div className="mini-logo">
          <span className="logo-dot"></span>
          AppForge
        </div>

        <div className="user-prompt">
          <b>You</b>
          <p>{prompt}</p>
          <small>just now</small>
        </div>

        <div className="ai-message">
          <b>AppForge AI</b>
          <p>
            I built a prototype for <b>{appName}</b>. I created entities, pages,
            APIs, auth rules, business logic, and validation checks.
          </p>

          <ul>
            <li>✓ Wrote intent/app_ir.json</li>
            <li>✓ Wrote entities/{entities[0] || "User"}</li>
            <li>✓ Wrote pages/Dashboard</li>
            <li>✓ Wrote api/routes.json</li>
            <li>✓ Wrote auth/rbac.json</li>
            <li>✓ Wrote runtime/preview</li>
          </ul>
        </div>

        <div className="chat-input">
          <input
            value={changeRequest}
            onChange={(e) => setChangeRequest(e.target.value)}
            placeholder="What would you like to change?"
          />

          <button
            onClick={() => {
              if (changeRequest.trim()) {
                setExtraFeatures([...extraFeatures, changeRequest]);
                setChangeRequest("");
              }
            }}
          >
            ➜
          </button>
        </div>

        <div className="suggestion-box">
          <p>Suggestions</p>
          <button onClick={() => setExtraFeatures([...extraFeatures, "Add contacts table"])}>
            Add contacts table
          </button>
          <button onClick={() => setExtraFeatures([...extraFeatures, "Add analytics chart"])}>
            Add analytics chart
          </button>
          <button onClick={() => setExtraFeatures([...extraFeatures, "Add billing page"])}>
            Add billing page
          </button>
        </div>
      </aside>

      <main className="builder">
        <header className="topbar">
          <div className="app-title-small">
            <span className="app-icon-small">✦</span>
            <div>
              <b>{appName}</b>
              <small>Generated workspace</small>
            </div>
          </div>

          <div className="top-actions">
            <button>Preview</button>

            <button
              onClick={() => {
                const blob = new Blob([JSON.stringify(result, null, 2)], {
                  type: "application/json",
                });

                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");

                a.href = url;
                a.download = "generated-app-spec.json";
                a.click();
              }}
            >
              Export JSON
            </button>

            <button className="publish-btn">Publish</button>
          </div>
        </header>

        <div className="builder-layout">
          <aside className="side-menu">
            {["overview", "data", "analytics", "security", "api", "settings"].map(
              (item) => (
                <button
                  key={item}
                  className={activeSection === item ? "selected" : ""}
                  onClick={() => setActiveSection(item)}
                >
                  {item}
                </button>
              )
            )}
          </aside>

          <section className="main-content">
            {activeSection === "overview" && (
              <>
                <div className="project-header">
                  <div className="project-icon">✦</div>

                  <div>
                    <h1>{appName}</h1>
                    <p>
                      A generated prototype built from your prompt using a
                      compiler-style AI pipeline.
                    </p>
                    <small>Created just now</small>

                    <div className="project-actions">
                      <button>Open App</button>
                      <button>Share App</button>
                    </div>
                  </div>
                </div>

                <div className="overview-grid">
                  <div className="settings-card">
                    <h3>Generated Pages</h3>
                    {pages.map((page, index) => (
                      <p key={index}>{page.route}</p>
                    ))}
                  </div>

                  <div className="settings-card">
                    <h3>Entities</h3>
                    {entities.map((entity) => (
                      <p key={entity}>{entity}</p>
                    ))}
                  </div>

                  <div className="settings-card">
                    <h3>System Status</h3>
                    <p>Status: {result?.status}</p>
                    <p>Latency: {result?.metrics?.latency_seconds}s</p>
                    <p>Repairs: {result?.metrics?.repair_count}</p>
                  </div>
                </div>

                <PrototypePreview result={result} extraFeatures={extraFeatures} />
              </>
            )}

            {activeSection === "data" && (
              <SchemaViewer title="Database Schema" data={result?.db_schema} />
            )}

            {activeSection === "analytics" && (
              <SchemaViewer title="Metrics" data={result?.metrics} />
            )}

            {activeSection === "security" && (
              <SchemaViewer title="Auth Rules" data={result?.auth_schema} />
            )}

            {activeSection === "api" && (
              <SchemaViewer title="API Schema" data={result?.api_schema} />
            )}

            {activeSection === "settings" && (
              <SchemaViewer title="Compiler Logs" data={result?.logs} />
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function PrototypePreview({ result, extraFeatures }) {
  const appType = result?.intent?.app_type?.toLowerCase() || "";

  if (appType.includes("travel")) {
    return <TravelPreview result={result} extraFeatures={extraFeatures} />;
  }

  if (appType.includes("project")) {
    return <ProjectPreview result={result} extraFeatures={extraFeatures} />;
  }

  if (appType.includes("inventory")) {
    return <InventoryPreview result={result} extraFeatures={extraFeatures} />;
  }

  return <CRMPreview result={result} extraFeatures={extraFeatures} />;
}

function CRMPreview({ result, extraFeatures }) {
  return (
    <div className="prototype-card">
      <div className="prototype-header">
        <h3>Generated CRM Application</h3>
        <button>Open App</button>
      </div>

      <div className="real-app-frame">
        <aside className="real-sidebar">
          <div className="real-logo">CRM Pro</div>

          <nav>
            <button className="real-active">Dashboard</button>
            <button>Contacts</button>
            <button>Companies</button>
            <button>Deals</button>
            <button>Tasks</button>
            <button>Analytics</button>
            <button>Settings</button>
          </nav>

          <div className="real-user-card">
            <div className="avatar">A</div>
            <div>
              <b>Admin User</b>
              <small>admin@crmpro.com</small>
            </div>
          </div>
        </aside>

        <main className="real-main">
          <header className="real-topbar">
            <div>
              <h1>Sales Dashboard</h1>
              <p>Manage contacts, deals, and customer activity.</p>
            </div>

            <button className="primary-btn">+ Add Contact</button>
          </header>

          <div className="real-stats">
            <div>
              <span>Total Revenue</span>
              <b>$84,230</b>
              <small className="green">+18% this month</small>
            </div>

            <div>
              <span>Contacts</span>
              <b>1,248</b>
              <small className="green">+124 new</small>
            </div>

            <div>
              <span>Open Deals</span>
              <b>89</b>
              <small className="orange">12 need follow-up</small>
            </div>

            <div>
              <span>Conversion</span>
              <b>32%</b>
              <small className="green">+4.2%</small>
            </div>
          </div>

          <div className="real-grid">
            <section className="real-card large">
              <div className="section-head">
                <h3>Revenue Overview</h3>
                <button>This Year</button>
              </div>

              <div className="smooth-chart">
                <span style={{ height: "38%" }}></span>
                <span style={{ height: "55%" }}></span>
                <span style={{ height: "48%" }}></span>
                <span style={{ height: "70%" }}></span>
                <span style={{ height: "62%" }}></span>
                <span style={{ height: "88%" }}></span>
                <span style={{ height: "76%" }}></span>
              </div>
            </section>

            <section className="real-card">
              <div className="section-head">
                <h3>Recent Activity</h3>
              </div>

              <div className="activity">
                <p><b>Jane Smith</b> moved deal to Proposal</p>
                <p><b>Rahul Nair</b> added a new contact</p>
                <p><b>Aisha K</b> completed follow-up task</p>
                <p><b>Robert Brown</b> updated company details</p>
              </div>
            </section>
          </div>

          <section className="real-card">
            <div className="section-head">
              <h3>Contacts</h3>
              <button>View All</button>
            </div>

            <table className="real-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Deal Value</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>Jane Smith</td>
                  <td>Acme Inc.</td>
                  <td>jane@acme.com</td>
                  <td><span className="status-active">Active</span></td>
                  <td>$12,000</td>
                </tr>

                <tr>
                  <td>Rahul Nair</td>
                  <td>Globex Corp.</td>
                  <td>rahul@globex.com</td>
                  <td><span className="status-new">New</span></td>
                  <td>$8,500</td>
                </tr>

                <tr>
                  <td>Aisha K</td>
                  <td>Northstar</td>
                  <td>aisha@northstar.com</td>
                  <td><span className="status-active">Active</span></td>
                  <td>$21,300</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="real-card">
            <div className="section-head">
              <h3>Deals Pipeline</h3>
            </div>

            <div className="real-kanban">
              {["Lead", "Qualified", "Proposal", "Negotiation", "Won"].map(
                (stage) => (
                  <div key={stage} className="real-kanban-col">
                    <b>{stage}</b>
                    <div className="deal-card">
                      <strong>CRM Implementation</strong>
                      <p>Acme Inc.</p>
                      <small>$15,000</small>
                    </div>
                  </div>
                )
              )}
            </div>
          </section>

          {extraFeatures?.length > 0 && (
            <section className="real-card">
              <h3>Recently Added by User</h3>
              {extraFeatures.map((item) => (
                <p key={item}>✓ {item}</p>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function TravelPreview({ result, extraFeatures }) {
  return (
    <div className="prototype-card">
      <div className="prototype-header">
        <h3>Generated Travel Planning App</h3>
        <button>Open App</button>
      </div>

      <div className="real-app-frame">
        <aside className="real-sidebar travel-theme">
          <div className="real-logo">TravelPal</div>

          <nav>
            <button className="real-active">Dashboard</button>
            <button>Trips</button>
            <button>Destinations</button>
            <button>Itinerary</button>
            <button>Packing List</button>
            <button>Budget</button>
            <button>Settings</button>
          </nav>

          <div className="real-user-card">
            <div className="avatar">T</div>
            <div>
              <b>Travel Admin</b>
              <small>planner@travelpal.com</small>
            </div>
          </div>
        </aside>

        <main className="real-main">
          <header className="real-topbar">
            <div>
              <h1>Trip Planning Dashboard</h1>
              <p>Plan trips, manage itineraries, track budgets, and organize packing lists.</p>
            </div>

            <button className="primary-btn">+ New Trip</button>
          </header>

          <div className="real-stats">
            <div>
              <span>Upcoming Trips</span>
              <b>4</b>
              <small className="green">2 this month</small>
            </div>

            <div>
              <span>Saved Destinations</span>
              <b>36</b>
              <small className="green">+8 added</small>
            </div>

            <div>
              <span>Packing Items</span>
              <b>58</b>
              <small className="orange">12 pending</small>
            </div>

            <div>
              <span>Budget Used</span>
              <b>72%</b>
              <small className="green">on track</small>
            </div>
          </div>

          <div className="real-grid">
            <section className="real-card large">
              <div className="section-head">
                <h3>Upcoming Itinerary</h3>
                <button>View Calendar</button>
              </div>

              <div className="timeline">
                <div>
                  <b>Paris</b>
                  <span>Day 1–4 · Hotel booked</span>
                </div>
                <div>
                  <b>Rome</b>
                  <span>Day 5–7 · Activities planned</span>
                </div>
                <div>
                  <b>Barcelona</b>
                  <span>Day 8–11 · Draft itinerary</span>
                </div>
              </div>
            </section>

            <section className="real-card">
              <div className="section-head">
                <h3>Travel Budget</h3>
              </div>

              <div className="budget-ring">
                <span>72%</span>
              </div>

              <p className="muted">₹72,000 used from ₹1,00,000 planned budget.</p>
            </section>
          </div>

          <section className="real-card">
            <div className="section-head">
              <h3>Destinations</h3>
              <button>Add Destination</button>
            </div>

            <div className="destination-grid">
              <div className="destination-card">
                <div className="destination-img blue"></div>
                <b>Paris</b>
                <p>5 days · Museum, cafés, Eiffel Tower</p>
                <span className="status-active">Booked</span>
              </div>

              <div className="destination-card">
                <div className="destination-img orange"></div>
                <b>Rome</b>
                <p>3 days · Colosseum, food tour, city walk</p>
                <span className="status-new">Planned</span>
              </div>

              <div className="destination-card">
                <div className="destination-img purple"></div>
                <b>Barcelona</b>
                <p>4 days · Beach, architecture, local markets</p>
                <span className="inactive-pill">Draft</span>
              </div>
            </div>
          </section>

          <section className="real-card">
            <div className="section-head">
              <h3>Packing Checklist</h3>
              <button>Generate List</button>
            </div>

            <div className="checklist-grid">
              <label><input type="checkbox" defaultChecked /> Passport</label>
              <label><input type="checkbox" defaultChecked /> Flight tickets</label>
              <label><input type="checkbox" /> Travel adapter</label>
              <label><input type="checkbox" /> First aid kit</label>
              <label><input type="checkbox" /> Camera</label>
              <label><input type="checkbox" /> Local SIM</label>
            </div>
          </section>

          {extraFeatures?.length > 0 && (
            <section className="real-card">
              <h3>Recently Added by User</h3>
              {extraFeatures.map((item) => (
                <p key={item}>✓ {item}</p>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function ProjectPreview({ result, extraFeatures }) {
  return (
    <div className="prototype-card">
      <div className="prototype-header">
        <h3>Generated Project Management App</h3>
        <button>Open App</button>
      </div>

      <div className="real-app-frame">
        <aside className="real-sidebar project-theme">
          <div className="real-logo">TaskMaster</div>

          <nav>
            <button className="real-active">Board</button>
            <button>Tasks</button>
            <button>Teams</button>
            <button>Calendar</button>
            <button>Reports</button>
            <button>Settings</button>
          </nav>

          <div className="real-user-card">
            <div className="avatar">P</div>
            <div>
              <b>Project Lead</b>
              <small>lead@taskmaster.com</small>
            </div>
          </div>
        </aside>

        <main className="real-main">
          <header className="real-topbar">
            <div>
              <h1>Project Board</h1>
              <p>Track tasks, deadlines, teams, sprints, and delivery progress.</p>
            </div>

            <button className="primary-btn">+ New Task</button>
          </header>

          <div className="real-stats">
            <div>
              <span>Total Tasks</span>
              <b>42</b>
              <small className="green">+6 this week</small>
            </div>

            <div>
              <span>Completed</span>
              <b>18</b>
              <small className="green">43%</small>
            </div>

            <div>
              <span>Team Members</span>
              <b>7</b>
              <small className="green">active</small>
            </div>

            <div>
              <span>Risk Level</span>
              <b>Low</b>
              <small className="green">on track</small>
            </div>
          </div>

          <section className="real-card">
            <div className="section-head">
              <h3>Sprint Board</h3>
              <button>View Timeline</button>
            </div>

            <div className="professional-kanban">
              {[
                ["Todo", "Design onboarding flow", "Create task model"],
                ["In Progress", "Build dashboard API", "Wire auth guards"],
                ["Review", "Validate schema output", "Test repair engine"],
                ["Done", "Create landing page", "Setup project shell"],
              ].map(([stage, task1, task2]) => (
                <div key={stage} className="professional-kanban-col">
                  <div className="kanban-head">
                    <b>{stage}</b>
                    <span>2</span>
                  </div>

                  <div className="pro-task-card">
                    <strong>{task1}</strong>
                    <p>Frontend · High priority</p>
                    <small>Due tomorrow</small>
                  </div>

                  <div className="pro-task-card">
                    <strong>{task2}</strong>
                    <p>Backend · Medium priority</p>
                    <small>Due this week</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="real-grid">
            <section className="real-card">
              <div className="section-head">
                <h3>Team Workload</h3>
              </div>

              <div className="workload-list">
                <div><span>Aleesha</span><progress value="80" max="100"></progress></div>
                <div><span>Rahul</span><progress value="55" max="100"></progress></div>
                <div><span>Aisha</span><progress value="70" max="100"></progress></div>
                <div><span>John</span><progress value="35" max="100"></progress></div>
              </div>
            </section>

            <section className="real-card">
              <div className="section-head">
                <h3>Upcoming Deadlines</h3>
              </div>

              <div className="activity">
                <p><b>UI Review</b> · Today</p>
                <p><b>API Integration</b> · Tomorrow</p>
                <p><b>Final Demo</b> · Friday</p>
              </div>
            </section>
          </div>

          {extraFeatures?.length > 0 && (
            <section className="real-card">
              <h3>Recently Added by User</h3>
              {extraFeatures.map((item) => (
                <p key={item}>✓ {item}</p>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

function InventoryPreview({ result }) {
  return (
    <div className="prototype-card">
      <div className="prototype-header">
        <h3>Inventory App Preview</h3>
        <button>Open in new tab</button>
      </div>

      <div className="prototype-frame">
        <aside className="proto-sidebar">
          <h3>{result?.intent?.app_name || "StockPilot"}</h3>
          <p className="active-nav">Inventory</p>
          <p>Products</p>
          <p>Suppliers</p>
          <p>Orders</p>
          <p>Reports</p>
        </aside>

        <main className="proto-main">
          <div className="proto-top">
            <h2>Inventory Dashboard</h2>
            <input placeholder="Search products..." />
          </div>

          <div className="stats-row">
            <div className="stat-box">
              <span>Total Products</span>
              <b>860</b>
              <small>+22 this month</small>
            </div>
            <div className="stat-box">
              <span>Low Stock</span>
              <b>14</b>
              <small>needs reorder</small>
            </div>
            <div className="stat-box">
              <span>Suppliers</span>
              <b>28</b>
              <small>verified</small>
            </div>
            <div className="stat-box">
              <span>Orders</span>
              <b>193</b>
              <small>active</small>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function SchemaViewer({ title, data }) {
  return (
    <div className="schema-viewer">
      <h2>{title}</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default App;